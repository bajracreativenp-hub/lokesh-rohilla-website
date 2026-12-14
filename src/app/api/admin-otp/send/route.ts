import crypto from 'crypto'
import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { sendEmail } from '@/lib/email-service'
import {
  checkRateLimit,
  escapeHtml,
  generateSecureOtp,
  getClientIp,
  getRequiredSigningSecret,
  isAllowedOrigin,
  isIpBlocked,
  logSecurityEvent,
  readJsonBodyWithLimit,
} from '@/lib/security'

export const dynamic = 'force-dynamic'

const GENERIC_SUCCESS_MESSAGE =
  'If this email is registered for admin access, a 6-digit verification code has been sent.'

export async function POST(request: Request) {
  const ip = getClientIp(request)

  if (isIpBlocked(ip, true)) {
    logSecurityEvent('admin_otp_blocked_ip', { ip })
    return NextResponse.json({ error: 'Access denied.' }, { status: 403 })
  }

  if (!isAllowedOrigin(request)) {
    logSecurityEvent('admin_otp_invalid_origin', { ip })
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 })
  }

  const ipLimit = checkRateLimit(`otp-send:ip:${ip}`, {
    max: 10,
    windowMs: 15 * 60 * 1000,
  })
  if (!ipLimit.allowed) {
    logSecurityEvent('admin_otp_send_rate_limited', { ip, scope: 'ip' })
    return NextResponse.json(
      { error: 'Too many verification code requests. Please wait before trying again.' },
      { status: 429, headers: { 'Retry-After': String(ipLimit.retryAfterSec) } },
    )
  }

  const parsedBody = await readJsonBodyWithLimit(request, 8 * 1024)
  if (!parsedBody.ok) {
    return NextResponse.json({ error: parsedBody.error }, { status: parsedBody.status })
  }

  try {
    const body = parsedBody.data as Record<string, unknown>
    const email = typeof body?.email === 'string' ? body.email.toLowerCase().trim().slice(0, 200) : ''

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 },
      )
    }

    const emailLimit = checkRateLimit(`otp-send:email:${email}`, {
      max: 3,
      windowMs: 15 * 60 * 1000,
    })
    if (!emailLimit.allowed) {
      logSecurityEvent('admin_otp_send_rate_limited', {
        ip,
        scope: 'email',
        emailDomain: email.split('@')[1],
      })
      return NextResponse.json(
        { error: 'Too many verification code requests for this account. Please wait 15 minutes.' },
        { status: 429, headers: { 'Retry-After': String(emailLimit.retryAfterSec) } },
      )
    }

    const payload = await getPayload({ config: configPromise })
    const secret = getRequiredSigningSecret()

    const usersResult = await payload.find({
      collection: 'users',
      where: {
        email: {
          equals: email,
        },
      },
      limit: 1,
    })

    const existingUser = usersResult.docs[0] as
      | { id: string | number; email: string; name?: string; role?: string }
      | undefined

    // Prevent email enumeration: return identical 200 response for unregistered addresses
    if (!existingUser) {
      logSecurityEvent('admin_otp_unknown_email', {
        ip,
        emailDomain: email.split('@')[1],
      })
      return NextResponse.json({
        success: true,
        message: GENERIC_SUCCESS_MESSAGE,
        sent: true,
      })
    }

    const code = generateSecureOtp()
    const nonce = crypto.randomUUID()
    const expiresAt = Date.now() + 10 * 60 * 1000 // 10 minutes

    const codeHash = crypto
      .createHmac('sha256', secret)
      .update(`${nonce}:${email}:${code}`)
      .digest('hex')

    const sessionPayload = JSON.stringify({
      jti: nonce,
      email,
      codeHash,
      exp: expiresAt,
      iat: Date.now(),
    })

    const sessionSignature = crypto
      .createHmac('sha256', secret)
      .update(sessionPayload)
      .digest('hex')

    const sessionToken = Buffer.from(`${sessionPayload}.${sessionSignature}`).toString('base64url')
    const safeName = escapeHtml(existingUser.name || 'there')

    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f7f9fd; margin: 0; padding: 32px 16px; color: #0b1730; }
          .container { max-width: 480px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; padding: 36px 32px; box-shadow: 0 4px 12px rgba(11,23,48,0.04); }
          .logo { display: inline-block; font-size: 14px; font-weight: 800; color: #1e5ae6; letter-spacing: 0.05em; text-transform: uppercase; margin-bottom: 20px; }
          h1 { font-size: 22px; font-weight: 800; color: #0b1730; margin: 0 0 12px 0; letter-spacing: -0.02em; }
          p { font-size: 14px; line-height: 1.6; color: #5d6679; margin: 0 0 20px 0; }
          .code-box { background: #eef2fa; border: 1.5px solid #bfdbfe; border-radius: 12px; padding: 20px; text-align: center; margin: 24px 0; }
          .code { font-family: ui-monospace, Menlo, Monaco, Consolas, monospace; font-size: 36px; font-weight: 800; letter-spacing: 10px; color: #1e5ae6; }
          .expiry { font-size: 12px; font-weight: 600; color: #8c96ab; margin-top: 10px; }
          .footer { font-size: 12px; color: #8c96ab; border-top: 1px solid #eef2fa; padding-top: 20px; margin-top: 28px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="logo">Lokesh Rohilla &bull; Admin Access</div>
          <h1>Your Login Verification Code</h1>
          <p>Hello ${safeName},</p>
          <p>Enter the 6-digit verification code below to securely sign in to your dashboard:</p>
          <div class="code-box">
            <div class="code">${code}</div>
            <div class="expiry">Valid for 10 minutes (single-use)</div>
          </div>
          <p>If you did not request this login code, please ignore this email and review your admin account security.</p>
          <div class="footer">
            &copy; ${new Date().getFullYear()} Lokesh Rohilla Studio. All rights reserved.
          </div>
        </div>
      </body>
      </html>
    `

    const { sent, provider } = await sendEmail({
      to: email,
      subject: `${code} is your Admin Login Code`,
      html: emailHtml,
      text: `Your admin verification code is: ${code}. Valid for 10 minutes (single-use).`,
    })

    if (!sent) {
      logSecurityEvent('admin_otp_delivery_failed', {
        ip,
        provider,
        emailDomain: email.split('@')[1],
      })
      return NextResponse.json(
        { error: 'Unable to deliver verification code right now. Please try again shortly.' },
        { status: 502 },
      )
    }

    logSecurityEvent('admin_otp_sent', {
      ip,
      provider,
      emailDomain: email.split('@')[1],
    })

    const response = NextResponse.json({
      success: true,
      message: GENERIC_SUCCESS_MESSAGE,
      sent: true,
    })

    response.cookies.set({
      name: 'admin_otp_session',
      value: sessionToken,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/api/admin-otp',
      maxAge: 600,
    })

    return response
  } catch (error) {
    console.error('[Admin OTP Send] Unexpected error:', error instanceof Error ? error.message : 'unknown')
    return NextResponse.json(
      { error: 'An unexpected error occurred while sending verification code.' },
      { status: 500 },
    )
  }
}
