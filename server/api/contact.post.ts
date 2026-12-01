import nodemailer from 'nodemailer'
import { createHash } from 'node:crypto'
import { defang, evaluate } from '../utils/antispam'
const attempts = new Map<string, { count: number; until: number }>()
export default defineEventHandler(async event => {
  const config = useRuntimeConfig(event)
  const origin = getHeader(event, 'origin')
  if (!origin || (origin !== new URL(config.public.siteUrl).origin && !(import.meta.dev && origin === getRequestURL(event).origin))) throw createError({ statusCode: 403, statusMessage: 'Origine refusée.' })
  if (!getHeader(event, 'content-type')?.startsWith('application/json')) throw createError({ statusCode: 415, statusMessage: 'Format invalide.' })
  if (Number(getHeader(event, 'content-length')) > 20000) throw createError({ statusCode: 413, statusMessage: 'Message trop long.' })
  const raw = await readRawBody(event)
  if (!raw || Buffer.byteLength(raw) > 20000) throw createError({ statusCode: 413, statusMessage: 'Message trop long.' })
  let body: Record<string, unknown>
  try { body = JSON.parse(raw) } catch { throw createError({ statusCode: 400, statusMessage: 'Demande invalide.' }) }
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw createError({ statusCode: 400, statusMessage: 'Demande invalide.' })
  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''
  if (name.length < 2 || name.length > 100 || /[\r\n]/.test(name) || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 20 || message.length > 5000) throw createError({ statusCode: 422, statusMessage: 'Vérifiez votre nom, votre email et votre message (20 à 5 000 caractères).' })
  const verdict = evaluate({ name, email, message, website: typeof body.website === 'string' ? body.website : '', startedAt: Number(body.startedAt) })
  if (verdict.action === 'reject') throw createError({ statusCode: verdict.reason === 'expired' ? 409 : 422, statusMessage: verdict.reason === 'expired' ? 'Le formulaire a expiré. Rechargez la page ; votre texte est conservé.' : 'Vérifiez votre nom, votre email et votre message.' })
  // Same response as a real send: the bot learns nothing.
  if (verdict.action === 'drop') { console.warn(`[contact] spam ignoré (${verdict.reason}, score ${verdict.score})`); return { sent: true } }
  if (!config.smtpHost || !config.smtpFrom) throw createError({ statusCode: 503, statusMessage: 'Le formulaire est en préparation. Écrivez-moi directement à florent.huitric@gmail.com.' })
  const now = Date.now()
  for (const [key, attempt] of attempts) if (attempt.until < now) attempts.delete(key)
  // Do not trust arbitrary forwarded IP headers behind the reverse proxy.
  const key = createHash('sha256').update(email.toLowerCase()).digest('hex')
  const attempt = attempts.get(key) || { count: 0, until: now + 900000 }
  const total = [...attempts.values()].reduce((sum, entry) => sum + entry.count, 0)
  if (attempt.count >= 3 || total >= 30) { setHeader(event, 'Retry-After', '900'); throw createError({ statusCode: 429, statusMessage: 'Trop de demandes. Réessayez dans quelques minutes ou utilisez le lien email.' }) }
  attempt.count++; attempts.set(key, attempt)
  const transport = nodemailer.createTransport({ host: config.smtpHost, port: Number(config.smtpPort), secure: String(config.smtpSecure) === 'true', auth: config.smtpUser ? { user: config.smtpUser, pass: config.smtpPassword } : undefined, connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000, disableFileAccess: true, disableUrlAccess: true })
  const subject = `${verdict.suspicious ? '[À vérifier] ' : ''}Nouvelle demande depuis florent-huitric.fr`
  const text = `Nom : ${name}\nEmail : ${email}\n\n${defang(message)}${verdict.suspicious ? '\n\n— Message signalé comme suspect (liens présents). Les liens ont été désactivés.' : ''}`
  try {
    const result = await transport.sendMail({ from: { name: 'Portfolio Florent Huitric', address: config.smtpFrom }, to: 'florent.huitric@gmail.com', replyTo: { name, address: email }, subject, text })
    if (!result.accepted.length) throw new Error('No accepted recipient')
    return { sent: true }
  } catch { throw createError({ statusCode: 502, statusMessage: 'Le message n’a pas pu être envoyé. Votre texte est conservé ; réessayez ou utilisez le lien email.' }) }
  finally { transport.close() }
})
