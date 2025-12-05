<script setup lang="ts">
const { displayText } = useTypingEffect([
  'Développeur Fullstack',
  'Créateur d\'expériences web',
  'Passionné de Vue.js',
  'Freelance disponible'
], 80, 40, 2500)

const heroRef = ref<HTMLElement | null>(null)
const titleRef = ref<HTMLElement | null>(null)
const subtitleRef = ref<HTMLElement | null>(null)
const ctaRef = ref<HTMLElement | null>(null)

onMounted(() => {
  const { gsap, fadeInUp, staggerFadeIn } = useGsap()

  // Timeline for hero animations
  const tl = gsap.timeline({ delay: 0.3 })

  tl.from('.hero-badge', {
    y: -20,
    opacity: 0,
    duration: 0.6,
    ease: 'power3.out'
  })
  .from('.hero-title', {
    y: 60,
    opacity: 0,
    duration: 1,
    ease: 'power3.out'
  }, '-=0.3')
  .from('.hero-subtitle', {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out'
  }, '-=0.5')
  .from('.hero-description', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out'
  }, '-=0.4')
  .from('.hero-cta', {
    y: 20,
    opacity: 0,
    duration: 0.6,
    ease: 'power3.out',
    stagger: 0.1
  }, '-=0.4')
  .from('.hero-scroll', {
    y: 20,
    opacity: 0,
    duration: 0.6,
    ease: 'power3.out'
  }, '-=0.2')
})

const scrollToProjects = () => {
  const element = document.querySelector('#projects')
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<template>
  <section
    id="hero"
    ref="heroRef"
    class="relative min-h-screen flex items-center justify-center overflow-hidden"
  >
    <!-- Animated background gradients -->
    <div class="absolute inset-0 overflow-hidden">
      <div class="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-primary-500/20 rounded-full blur-[120px] animate-float" />
      <div class="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[100px] animate-float" style="animation-delay: -3s" />
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-pink-500/10 rounded-full blur-[150px] animate-float" style="animation-delay: -1.5s" />
    </div>

    <!-- Content -->
    <div class="container mx-auto px-6 relative z-10 text-center">
      <!-- Badge -->
      <div class="hero-badge inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
        <span class="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        <span class="text-sm text-dark-300">Disponible pour de nouvelles missions</span>
      </div>

      <!-- Title -->
      <h1 ref="titleRef" class="hero-title text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
        <span class="block text-dark-50">Florent Huitric</span>
        <span class="block gradient-text mt-2">{{ displayText }}<span class="typing-cursor" /></span>
      </h1>

      <!-- Subtitle -->
      <p ref="subtitleRef" class="hero-subtitle text-xl md:text-2xl text-dark-400 max-w-2xl mx-auto mb-4">
        Je conçois et développe des applications web modernes,
        <span class="text-dark-200">performantes</span> et
        <span class="text-dark-200">élégantes</span>.
      </p>

      <!-- Description -->
      <p class="hero-description text-dark-500 max-w-xl mx-auto mb-12">
        Spécialisé en Vue.js, Nuxt, Node.js et TypeScript.
        Transformons ensemble vos idées en expériences digitales exceptionnelles.
      </p>

      <!-- CTAs -->
      <div ref="ctaRef" class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href="#projects"
          class="hero-cta group relative px-8 py-4 rounded-full bg-gradient-to-r from-primary-500 to-purple-500 text-white font-semibold overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-primary-500/30 hover-lift"
          @click.prevent="scrollToProjects"
        >
          <span class="relative z-10 flex items-center gap-2">
            Voir mes projets
            <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
          <div class="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </a>

        <a
          href="#contact"
          class="hero-cta px-8 py-4 rounded-full border border-dark-700 text-dark-200 font-semibold hover:border-primary-500 hover:text-primary-400 transition-all duration-300 hover-lift"
          @click.prevent="() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })"
        >
          Me contacter
        </a>
      </div>

      <!-- Scroll indicator -->
      <div class="hero-scroll absolute bottom-12 left-1/2 -translate-x-1/2">
        <button
          class="flex flex-col items-center gap-2 text-dark-500 hover:text-primary-400 transition-colors"
          @click="scrollToProjects"
        >
          <span class="text-sm">Défiler</span>
          <div class="w-6 h-10 rounded-full border-2 border-current flex justify-center pt-2">
            <div class="w-1.5 h-1.5 bg-current rounded-full animate-bounce" />
          </div>
        </button>
      </div>
    </div>
  </section>
</template>
