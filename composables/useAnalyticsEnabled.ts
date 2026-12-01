export function useAnalyticsEnabled() {
  const config = useRuntimeConfig().public
  return computed(() => String(config.analyticsEnabled) === 'true')
}
