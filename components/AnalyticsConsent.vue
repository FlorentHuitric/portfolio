<script setup lang="ts">
const enabled = useAnalyticsEnabled()
useHead(() => ({ script: enabled.value ? [{ src: '/analytics/consent.js', defer: true, 'data-website': '18bbc1f8-c96f-4e8b-b3cf-1bd11616b55e', 'data-domain': 'florent-huitric.fr', 'data-settings-mode': 'footer' }] : [] }))
const open = useState('analytics-preferences-open', () => false)
watch(open, value => { if (value && import.meta.client) { window.dispatchEvent(new Event('portfolio:privacy')); open.value = false } })
</script>
<template><span hidden aria-hidden="true"></span></template>
