<script setup lang="ts">
interface Project {
  title: string
  description: string
  image: string
  tags: string[]
  link: string
  gradient: string
}

const props = defineProps<{
  project: Project
  index: number
}>()

const cardRef = ref<HTMLElement | null>(null)
const { tiltStyle, glareStyle, handleMouseMove, handleMouseLeave } = useTiltEffect(8)

const onMouseMove = (e: MouseEvent) => {
  if (cardRef.value) {
    handleMouseMove(e, cardRef.value)
  }
}
</script>

<template>
  <article
    ref="cardRef"
    class="project-card group relative rounded-2xl overflow-hidden bg-dark-900/50 border border-dark-800 hover:border-primary-500/50 transition-all duration-500"
    :style="tiltStyle"
    @mousemove="onMouseMove"
    @mouseleave="handleMouseLeave"
  >
    <!-- Glare effect -->
    <div
      class="absolute inset-0 pointer-events-none transition-opacity duration-300 z-20"
      :style="glareStyle"
    />

    <!-- Gradient overlay on hover -->
    <div
      class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
      :class="project.gradient"
    />

    <!-- Image placeholder with gradient -->
    <div class="relative h-56 overflow-hidden">
      <div
        class="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
        :class="project.gradient"
      >
        <!-- Project mockup/icon -->
        <div class="absolute inset-0 flex items-center justify-center">
          <div class="text-6xl font-bold text-white/20">
            {{ project.title.charAt(0) }}
          </div>
        </div>
      </div>

      <!-- Overlay gradient -->
      <div class="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />

      <!-- Tags floating on image -->
      <div class="absolute top-4 right-4 flex flex-wrap gap-2 justify-end">
        <span
          v-for="tag in project.tags.slice(0, 3)"
          :key="tag"
          class="px-3 py-1 text-xs font-medium rounded-full bg-dark-900/80 backdrop-blur-sm text-dark-200 border border-dark-700"
        >
          {{ tag }}
        </span>
      </div>
    </div>

    <!-- Content -->
    <div class="relative p-6 z-10">
      <h3 class="text-2xl font-bold text-dark-50 mb-3 group-hover:gradient-text transition-all duration-300">
        {{ project.title }}
      </h3>
      <p class="text-dark-400 mb-6 line-clamp-2">
        {{ project.description }}
      </p>

      <!-- Link -->
      <a
        :href="project.link"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-2 text-primary-400 font-medium hover:text-primary-300 transition-colors group/link"
      >
        <span>Visiter le site</span>
        <svg
          class="w-5 h-5 transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </a>
    </div>

    <!-- Border glow on hover -->
    <div class="absolute inset-0 rounded-2xl border-2 border-primary-500/0 group-hover:border-primary-500/30 transition-all duration-500 pointer-events-none" />
  </article>
</template>

<style scoped>
.project-card {
  transform-style: preserve-3d;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
