<script setup lang="ts">
const theme = useCookie<'night' | 'day'>('astren-theme', { default: () => 'night', maxAge: 31536000, sameSite: 'lax' })
if (theme.value !== 'day') theme.value = 'night'
useHead(() => ({ htmlAttrs: { 'data-theme': theme.value }, meta: [{ name: 'theme-color', content: theme.value === 'day' ? '#F1E9DA' : '#0E0B12' }] }))
const changing = ref(false)
async function toggle() {
  if (changing.value) return
  const update = async () => { theme.value = theme.value === 'night' ? 'day' : 'night'; await nextTick() }
  const doc = document as Document & { startViewTransition?: (update: () => Promise<void>) => { finished: Promise<void> } }
  if (doc.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    changing.value = true
    try { await doc.startViewTransition(update).finished } finally { changing.value = false }
  } else await update()
}
</script>
<template>
  <button class="theme-switch" :aria-label="theme === 'night' ? 'Passer au thème de jour' : 'Passer au thème de nuit'" :aria-pressed="theme === 'day'" @click="toggle">
    <span class="theme-orb" aria-hidden="true"><svg viewBox="0 0 32 32"><circle class="sun-core" cx="16" cy="16" r="6"/><path class="sun-rays" d="M16 2v4M16 26v4M2 16h4M26 16h4M6 6l3 3M23 23l3 3M6 26l3-3M23 9l3-3"/><path class="moon-core" d="M23 23A11 11 0 0 1 10 6A11 11 0 1 0 23 23Z"/></svg></span>
    <span class="theme-switch-label">{{ theme === 'night' ? 'Vers le jour' : 'Vers la nuit' }}</span>
  </button>
</template>
