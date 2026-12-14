import crypto from 'crypto'
import { SignJWT } from 'jose'
import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import {
  checkRateLimit,
  getClientIp,
  getRequiredSigningSecret,
  isAllowedOrigin,
  isIpBlocked,
  isOtpChallengeBlocked,
  logSecurityEvent,
  markOtpChallengeConsumed,
  readJsonBodyWithLimit,
  recordOtpChallengeFailure,
  timingSafeEqualHex,
} from '@/lib/security'

export const dynamic = 'force-dynamic'

const SAFE_ADMIN_REDIRECT_RE = /^\/admin(\/[a-zA-Z0-9/_-]*)?$/

function parseCookieValue(cookieHeader: string, targetName: string): string | undefined {
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=')
    if (idx === -1) continue
    const k = part.slice(0, idx).trim()
    if (k === targetName) {
      try {
        return decodeURIComponent(part.slice(idx + 1).trim())
      } catch {
        return undefined
      }
    }
  }
  return undefined
}

export async function POST(request: Request) {
  const ip = getClientIp(request)

  if (isIpBlocked(ip, true)) {
    logSecurityEvent('admin_otp_verify_blocked_ip', { ip })
    return NextResponse.json({ error: 'Access denied.' }, { status: 403 })
  }

  if (!isAllowedOrigin(request)) {
    logSecurityEvent('admin_otp_verify_invalid_origin', { ip })
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 })
  }

  const ipLimit = checkRateLimit(`otp-verify:ip:${ip}`, {
    max: 15,
    windowMs: 15 * 60 * 1000,
  })
  if (!ipLimit.allowed) {
    logSecurityEvent('admin_otp_verify_rate_limited', { ip })
    return NextResponse.json(
      { error: 'Too many verification attempts. Please wait 15 minutes.' },
      { status: 429, headers: { 'Retry-After': String(ipLimit.retryAfterSec) } },
    )
  }

  const parsedBody = await readJsonBodyWithLimit(request, 8 * 1024)
  if (!parsedBody.ok) {
    return NextResponse.json({ error: parsedBody.error }, { status: parsedBody.status })
  }

  try {
    const body = parsedBody.data as Record<string, unknown>
    const code = typeof body?.code === 'string' ? body.code.trim() : ''

    if (!code || !/^\d{6}$/.test(code)) {
      return NextResponse.json(
        { error: 'Please enter a valid 6-digit numeric verification code.' },
        { status: 400 },
      )
    }

    const sessionToken = parseCookieValue(request.headers.get('cookie') || '', 'admin_otp_session')
    if (!sessionToken) {
      return NextResponse.json(
        { error: 'Verification session expired. Please request a new code.' },
        { status: 400 },
      )
    }

    const secret = getRequiredSigningSecret()

    let sessionPayloadRaw: string
    let signature: string
    try {
      const decoded = Buffer.from(sessionToken, 'base64url').toString('utf-8')
      const dotIndex = decoded.lastIndexOf('.')
      if (dotIndex === -1) throw new Error('Invalid token format')
      sessionPayloadRaw = decoded.slice(0, dotIndex)
      signature = decoded.slice(dotIndex + 1)
    } catch {
      return NextResponse.json(
        { error: 'Invalid verification session. Please request a new code.' },
        { status: 400 },
      )
    }

    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(sessionPayloadRaw)
      .digest('hex')

    if (!timingSafeEqualHex(signature, expectedSignature)) {
      logSecurityEvent('admin_otp_invalid_signature', { ip })
      return NextResponse.json(
        { error: 'Invalid verification session. Please request a new code.' },
        { status: 400 },
      )
    }

    const session = JSON.parse(sessionPayloadRaw) as {
      jti?: string
      email: string
      codeHash: string
      exp: number
    }

    if (!session.jti || !session.email || !session.codeHash || !session.exp) {
      return NextResponse.json(
        { error: 'Invalid verification session. Please request a new code.' },
        { status: 400 },
      )
    }

    if (Date.now() > session.exp) {
      return NextResponse.json(
        { error: 'Verification code has expired. Please request a new code.' },
        { status: 400 },
      )
    }

    // Server-side brute-force & replay protection (cannot be bypassed by replaying an older cookie)
    if (isOtpChallengeBlocked(session.jti, 5)) {
      logSecurityEvent('admin_otp_challenge_blocked', {
        ip,
        emailDomain: session.email.split('@')[1],
      })
      return NextResponse.json(
        { error: 'This verification code is no longer valid. Please request a new code.' },
        { status: 429 },
      )
    }

    const inputHash = crypto
      .createHmac('sha256', secret)
      .update(`${session.jti}:${session.email}:${code}`)
      .digest('hex')

    if (!timingSafeEqualHex(inputHash, session.codeHash)) {
      const failure = recordOtpChallengeFailure(session.jti, session.exp, 5)
      logSecurityEvent('admin_otp_invalid_code', {
        ip,
        attempts: failure.attempts,
        locked: failure.locked,
        emailDomain: session.email.split('@')[1],
      })

      if (failure.locked) {
        const lockedRes = NextResponse.json(
          { error: 'Too many incorrect attempts. Please request a new code.' },
          { status: 429 },
        )
        lockedRes.cookies.set({
          name: 'admin_otp_session',
          value: '',
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'strict',
          path: '/api/admin-otp',
          maxAge: 0,
        })
        return lockedRes
      }

      return NextResponse.json(
        { error: `Invalid verification code. (${Math.max(0, 5 - failure.attempts)} attempts remaining)` },
        { status: 400 },
      )
    }

    // Consume challenge immediately so the OTP is strictly single-use
    markOtpChallengeConsumed(session.jti, session.exp)

    const payload = await getPayload({ config: configPromise })
    const usersResult = await payload.find({
      collection: 'users',
      where: {
        email: {
          equals: session.email,
        },
      },
      limit: 1,
    })

    const user = usersResult.docs[0] as unknown as {
      id: string | number
      email: string
      name?: string
      role?: string
    }

    if (!user) {
      return NextResponse.json({ error: 'Authentication failed.' }, { status: 401 })
    }

    const signingSecret = payload.secret || secret
    const secretKey = new TextEncoder().encode(signingSecret)
    const issuedAt = Math.floor(Date.now() / 1000)
    const exp = issuedAt + 24 * 3600 // 24-hour admin session TTL
    const sid = crypto.randomUUID()

    const payloadToken = await new SignJWT({
      id: user.id,
      collection: 'users',
      email: user.email,
      name: user.name,
      role: user.role,
      sid,
    })
      .setProtectedHeader({
        alg: 'HS256',
        authVersion: 1,
        typ: 'JWT',
      })
      .setIssuedAt(issuedAt)
      .setExpirationTime(exp)
      .sign(secretKey)

    const rawRedirect = typeof body?.redirect === 'string' ? body.redirect.trim() : ''
    const redirectUrl = SAFE_ADMIN_REDIRECT_RE.test(rawRedirect) ? rawRedirect : '/admin'

    logSecurityEvent('admin_otp_login_success', {
      ip,
      userId: String(user.id),
      role: user.role || 'unknown',
    })

    const response = NextResponse.json({
      success: true,
      message: 'Authentication successful! Redirecting to studio...',
      redirect: redirectUrl,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    })

    const cookieName = `${payload.config.cookiePrefix || 'payload'}-token`
    response.cookies.set({
      name: cookieName,
      value: payloadToken,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 24 * 3600,
    })

    if (cookieName !== 'payload-token') {
      response.cookies.set({
        name: 'payload-token',
        value: payloadToken,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 24 * 3600,
      })
    }

    response.cookies.set({
      name: 'admin_otp_session',
      value: '',
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/api/admin-otp',
      maxAge: 0,
    })

    return response
  } catch (error) {
    console.error('[Admin OTP Verify] Unexpected error:', error instanceof Error ? error.message : 'unknown')
    return NextResponse.json(
      { error: 'An unexpected error occurred during verification.' },
      { status: 500 },
    )
  }
}
