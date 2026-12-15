import { Resend } from 'resend'

export type SendEmailOptions = {
  to: string
  subject: string
  html: string
  text?: string
  from?: string
  replyTo?: string
}

export type SendEmailResult = {
  sent: boolean
  provider: string
  error?: string
}

let resendInstance: Resend | null = null

function getResendKey(): string | undefined {
  const rawKey = process.env.RESEND_API_KEY
  if (!rawKey) return undefined
  return rawKey.trim().replace(/^["']|["']$/g, '')
}

function getResend(): Resend | null {
  const key = getResendKey()
  if (!resendInstance && key) {
    resendInstance = new Resend(key)
  }
  return resendInstance
}

/**
 * Transactional email sender backed by Resend (with optional Brevo fallback).
 * Never logs OTP bodies in production and never redirects admin codes to hardcoded addresses.
 */
export async function sendEmail({
  to,
  subject,
  html,
  text,
  from: customFrom,
  replyTo,
}: SendEmailOptions): Promise<SendEmailResult> {
  const plainText = text || html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()

  const resend = getResend()
  if (resend) {
    try {
      const from = customFrom || process.env.EMAIL_FROM || 'Lokesh Rohilla Studio <login@lokeshrohilla.com>'
      const { data, error } = await resend.emails.send({
        from,
        to: [to],
        ...(replyTo ? { replyTo } : {}),
        subject,
        html,
        text: plainText,
      })

      if (!error && data) {
        return { sent: true, provider: 'resend' }
      }

      if (error) {
        console.warn('[EmailService] Resend delivery error:', error.name || error.message)
        return {
          sent: false,
          provider: 'resend',
          error: 'Email delivery failed.',
        }
      }
    } catch (err: unknown) {
      console.warn(
        '[EmailService] Resend exception:',
        err instanceof Error ? err.message : 'unknown',
      )
      return { sent: false, provider: 'resend', error: 'Email service unavailable.' }
    }
  }

  if (process.env.BREVO_API_KEY) {
    try {
      const fromEmail = process.env.EMAIL_FROM || 'connect@lokeshrohilla.com'
      const res = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'api-key': process.env.BREVO_API_KEY,
          'Content-Type': 'application/json',
        },
        signal: AbortSignal.timeout(10_000),
        body: JSON.stringify({
          sender: { name: 'Lokesh Rohilla Studio', email: fromEmail },
          to: [{ email: to }],
          subject,
          htmlContent: html,
          textContent: plainText,
        }),
      })

      if (res.ok) {
        return { sent: true, provider: 'brevo' }
      }
    } catch (err) {
      console.warn(
        '[EmailService] Brevo request failed:',
        err instanceof Error ? err.message : 'unknown',
      )
    }
  }

  if (process.env.NODE_ENV === 'development') {
    console.info('[EmailService:dev] Outbound email skipped (no provider configured):', {
      toDomain: to.split('@')[1],
      subject,
    })
  }

  return { sent: false, provider: 'unconfigured' }
}
