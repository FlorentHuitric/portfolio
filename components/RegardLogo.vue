<script setup lang="ts">
const id = useId().replace(/:/g, '')
</script>
<template>
  <svg viewBox="0 0 280 130" fill="none" aria-hidden="true" class="regard-logo">
    <defs><radialGradient :id="id" cx="42%" cy="40%" r="60%"><stop stop-color="#F8E8B4"/><stop offset=".6" stop-color="#E3C57A"/><stop offset="1" stop-color="#B98F50"/></radialGradient></defs>
    <path class="regard-brow" d="M30 30 Q150 4 248 26" stroke="var(--blue, #88A2B4)" stroke-width="2.4" stroke-linecap="round"/>
    <path class="regard-outline" d="M16 74 C74 24 168 24 236 72 C251 76 259 74 264 60 M16 74 Q140 118 236 72" stroke="var(--linen, #EFE3D2)" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M120 42 A30 30 0 1 0 149 80 A27 27 0 1 1 120 42Z" :fill="`url(#${id})`"/>
  </svg>
</template>
