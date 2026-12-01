export default defineEventHandler(event => {
  setHeader(event, 'Cache-Control', 'no-store')
  const config = useRuntimeConfig(event)
  return { available: Boolean(config.smtpHost && config.smtpFrom) }
})
