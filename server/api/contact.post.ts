import nodemailer from 'nodemailer'
import { clean, defang, evaluate, LIMITS } from '../utils/antispam'
import { isRateLimited } from '../utils/rateLimit'

let transporter: nodemailer.Transporter | null = null

function getTransporter() {
  const { smtp } = useRuntimeConfig()
  if (!smtp.host || !smtp.user || !smtp.pass) {
    throw createError({ statusCode: 500, message: 'Envoi indisponible' })
  }
  transporter ??= nodemailer.createTransport({
    host: smtp.host,
    port: Number(smtp.port) || 465,
    secure: (Number(smtp.port) || 465) === 465,
    auth: { user: smtp.user, pass: smtp.pass }
  })
  return transporter
}

export default defineEventHandler(async (event) => {
  const origin = getRequestHeader(event, 'origin')
  const { public: { siteUrl } } = useRuntimeConfig()
  const bare = (u: string) => {
    try { return new URL(u).hostname.replace(/^www\./, '') } catch { return '' }
  }
  if (origin && siteUrl && bare(origin) !== bare(siteUrl) && !import.meta.dev) {
    throw createError({ statusCode: 403, message: 'Origine refusée' })
  }

  const ip = getRequestIP(event, { xForwardedFor: true }) ?? 'unknown'
  if (isRateLimited(ip)) {
    throw createError({ statusCode: 429, message: 'Trop de messages, réessayez plus tard' })
  }

  const body = await readBody<Record<string, unknown>>(event).catch(() => ({}))
  const payload = {
    name: clean(body?.name, LIMITS.name),
    email: clean(body?.email, LIMITS.email),
    subject: clean(body?.subject, LIMITS.subject),
    message: clean(body?.message, LIMITS.message, false),
    website: clean(body?.website, 200),
    startedAt: Number(body?.startedAt)
  }

  const verdict = evaluate(payload)

  if (verdict.action === 'reject') {
    throw createError({ statusCode: 400, message: 'Formulaire invalide' })
  }
  if (verdict.action === 'drop') {
    // Réponse identique à un succès : le bot n'apprend rien.
    console.warn(`[contact] spam ignoré (${verdict.reason}, score ${verdict.score}) ip=${ip}`)
    return { ok: true }
  }

  const { smtp } = useRuntimeConfig()
  const prefix = verdict.suspicious ? '[À vérifier] ' : ''
  const text = [
    `Nom : ${payload.name}`,
    `Email : ${payload.email}`,
    `Sujet : ${payload.subject}`,
    '',
    defang(payload.message),
    '',
    verdict.suspicious
      ? '— Message signalé comme suspect (liens présents). Les liens ont été désactivés.'
      : ''
  ].join('\n')

  await getTransporter().sendMail({
    from: { name: 'Portfolio Florent Huitric', address: smtp.user },
    to: smtp.to || smtp.user,
    replyTo: payload.email,
    subject: `${prefix}Nouvelle demande depuis florent-huitric.fr — ${defang(payload.subject)}`,
    text
  })

  return { ok: true }
})
