<script setup lang="ts">
const skillCategories = [
  {
    title: 'Frontend',
    icon: '🎨',
    skills: [
      { name: 'Vue.js', level: 95 },
      { name: 'Nuxt', level: 90 },
      { name: 'React', level: 85 },
      { name: 'TypeScript', level: 85 },
      { name: 'Tailwind CSS', level: 95 }
    ]
  },
  {
    title: 'Backend',
    icon: '⚙️',
    skills: [
      { name: 'Laravel', level: 90 },
      { name: 'PHP', level: 90 },
      { name: 'Node.js', level: 80 },
      { name: 'GraphQL', level: 80 },
      { name: 'PostgreSQL', level: 75 }
    ]
  },
  {
    title: 'DevOps & Tools',
    icon: '🚀',
    skills: [
      { name: 'Docker', level: 85 },
      { name: 'Git', level: 90 },
      { name: 'Linux', level: 80 },
      { name: 'Alpine.js', level: 85 },
      { name: 'Traefik', level: 70 }
    ]
  }
]

// Technologies pour le défilement horizontal - row 1 (gauche vers droite)
const techRow1 = [
  'Vue.js', 'Nuxt', 'React', 'TypeScript', 'JavaScript',
  'Laravel', 'PHP', 'Node.js', 'GraphQL', 'Apollo'
]

// Technologies pour le défilement horizontal - row 2 (droite vers gauche)
const techRow2 = [
  'Docker', 'Tailwind CSS', 'Alpine.js', 'WebSocket', 'Git',
  'PostgreSQL', 'MySQL', 'REST API', 'Prisma', 'Vite'
]

onMounted(() => {
  const { gsap } = useGsap()

  // Animate skill cards
  gsap.from('.skill-card', {
    scrollTrigger: {
      trigger: '.skills-grid',
      start: 'top 75%',
      toggleActions: 'play none none reverse'
    },
    y: 60,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out'
  })

  // Animate progress bars
  gsap.from('.skill-progress', {
    scrollTrigger: {
      trigger: '.skills-grid',
      start: 'top 70%',
      toggleActions: 'play none none reverse'
    },
    scaleX: 0,
    transformOrigin: 'left center',
    duration: 1.2,
    stagger: 0.05,
    ease: 'power3.out',
    delay: 0.3
  })

  // Horizontal scroll effect for tech row 1 (scrolls left as page scrolls down)
  gsap.to('.tech-scroll-row-1', {
    scrollTrigger: {
      trigger: '.tech-scroll-container',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1
    },
    x: -200,
    ease: 'none'
  })

  // Horizontal scroll effect for tech row 2 (scrolls right as page scrolls down)
  gsap.to('.tech-scroll-row-2', {
    scrollTrigger: {
      trigger: '.tech-scroll-container',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1
    },
    x: 200,
    ease: 'none'
  })
})
</script>

<template>
  <section id="skills" class="relative py-32 overflow-hidden">
    <!-- Background -->
    <div class="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-[120px]" />

    <div class="container mx-auto px-6 relative z-10">
      <!-- Section header -->
      <div class="text-center mb-20">
        <span class="inline-block text-primary-400 font-mono text-sm tracking-wider mb-4">
          // COMPÉTENCES TECHNIQUES
        </span>
        <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold text-dark-50 mb-6">
          Technologies <span class="gradient-text">maîtrisées</span>
        </h2>
        <p class="text-dark-400 text-lg max-w-2xl mx-auto">
          Un stack technique moderne et polyvalent pour concevoir
          des applications web performantes et scalables.
        </p>
      </div>

      <!-- Skills grid -->
      <div class="skills-grid grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-20">
        <div
          v-for="category in skillCategories"
          :key="category.title"
          class="skill-card glass rounded-2xl p-8 hover:border-primary-500/30 transition-all duration-500"
        >
          <div class="flex items-center gap-3 mb-6">
            <span class="text-3xl">{{ category.icon }}</span>
            <h3 class="text-xl font-bold text-dark-50">{{ category.title }}</h3>
          </div>

          <div class="space-y-4">
            <div
              v-for="skill in category.skills"
              :key="skill.name"
              class="space-y-2"
            >
              <div class="flex justify-between text-sm">
                <span class="text-dark-300">{{ skill.name }}</span>
                <span class="text-dark-500">{{ skill.level }}%</span>
              </div>
              <div class="h-2 bg-dark-800 rounded-full overflow-hidden">
                <div
                  class="skill-progress h-full rounded-full bg-gradient-to-r from-primary-500 to-purple-500"
                  :style="{ width: `${skill.level}%` }"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Tech horizontal scroll -->
      <div class="tech-scroll-container overflow-hidden py-8">
        <h3 class="text-center text-dark-500 text-sm uppercase tracking-wider mb-8">
          Stack complet
        </h3>

        <!-- Row 1 - scrolls left -->
        <div class="relative mb-4">
          <div class="tech-scroll-row-1 flex gap-4 whitespace-nowrap" style="transform: translateX(100px)">
            <span
              v-for="tech in [...techRow1, ...techRow1]"
              :key="tech + '-row1-' + Math.random()"
              class="tech-badge hover:scale-105 cursor-default flex-shrink-0"
            >
              {{ tech }}
            </span>
          </div>
        </div>

        <!-- Row 2 - scrolls right -->
        <div class="relative">
          <div class="tech-scroll-row-2 flex gap-4 whitespace-nowrap" style="transform: translateX(-100px)">
            <span
              v-for="tech in [...techRow2, ...techRow2]"
              :key="tech + '-row2-' + Math.random()"
              class="tech-badge hover:scale-105 cursor-default flex-shrink-0"
            >
              {{ tech }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
