<script setup lang="ts">
const { x, y } = useMouse()
const cursorVisible = ref(false)

onMounted(() => {
  cursorVisible.value = true
})
</script>

<template>
  <div class="min-h-screen bg-dark-950 text-dark-50">
    <!-- Noise overlay -->
    <div class="noise-overlay" />

    <!-- Cursor glow effect -->
    <div
      v-if="cursorVisible"
      class="cursor-glow hidden lg:block"
      :style="{ left: `${x}px`, top: `${y}px` }"
    />

    <!-- Grid pattern background -->
    <div class="fixed inset-0 grid-pattern opacity-50" />

    <!-- Main content -->
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<style>
/* Global styles imported via nuxt.config */
</style>
