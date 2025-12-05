<script setup lang="ts">
const experiences = [
  {
    period: 'Février 2025 - Présent',
    title: 'Développeur Web Fullstack',
    company: 'Maison Cadiou',
    description: 'Développement et maintenance d\'applications web pour une entreprise bretonne spécialisée dans les menuiseries extérieures. Participation à l\'évolution des outils internes et des sites clients.',
    highlights: ['Laravel', 'PHP', 'Alpine.js', 'Docker'],
    current: true
  },
  {
    period: 'Sept. 2023 - Fév. 2025',
    title: 'Concepteur Développeur d\'Applications',
    company: 'O\'clock - Alternance',
    description: 'Formation RNCP niveau 6 en alternance. Conception et développement d\'applications complètes, architecture logicielle, méthodologies agiles et bonnes pratiques de développement.',
    highlights: ['React', 'Node.js', 'GraphQL', 'PostgreSQL'],
    current: false
  },
  {
    period: 'Oct. 2022 - Juin 2023',
    title: 'Développeur Web & Web Mobile',
    company: 'Open Campus Brest',
    description: 'Formation RNCP niveau 5. Apprentissage des fondamentaux du développement web frontend et backend, création de sites responsives et d\'applications web.',
    highlights: ['HTML/CSS', 'JavaScript', 'PHP', 'MySQL'],
    current: false
  },
  {
    period: 'Début 2022',
    title: 'Reconversion Autodidacte',
    company: 'Formation personnelle',
    description: 'Début de ma reconversion professionnelle vers le développement web. Auto-formation intensive aux technologies web modernes, projets personnels et découverte de la programmation.',
    highlights: ['Autodidacte', 'Projets perso', 'Veille tech'],
    current: false
  }
]

onMounted(() => {
  const { gsap } = useGsap()

  gsap.from('.timeline-item', {
    scrollTrigger: {
      trigger: '.timeline',
      start: 'top 75%',
      toggleActions: 'play none none reverse'
    },
    x: -50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power3.out'
  })

  gsap.from('.timeline-line', {
    scrollTrigger: {
      trigger: '.timeline',
      start: 'top 75%',
      toggleActions: 'play none none reverse'
    },
    scaleY: 0,
    transformOrigin: 'top center',
    duration: 1.5,
    ease: 'power3.out'
  })
})
</script>

<template>
  <section id="experience" class="relative py-32 overflow-hidden">
    <!-- Background -->
    <div class="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px]" />

    <div class="container mx-auto px-6 relative z-10">
      <!-- Section header -->
      <div class="text-center mb-20">
        <span class="inline-block text-primary-400 font-mono text-sm tracking-wider mb-4">
          // PARCOURS PROFESSIONNEL
        </span>
        <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold text-dark-50 mb-6">
          Mon <span class="gradient-text">expérience</span>
        </h2>
        <p class="text-dark-400 text-lg max-w-2xl mx-auto">
          Un parcours riche en apprentissages et en projets variés,
          toujours guidé par la passion du code et de l'innovation.
        </p>
      </div>

      <!-- Timeline -->
      <div class="timeline relative max-w-3xl mx-auto">
        <!-- Vertical line -->
        <div class="timeline-line absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500 via-purple-500 to-pink-500 transform md:-translate-x-1/2" />

        <!-- Timeline items -->
        <div class="space-y-12">
          <div
            v-for="(exp, index) in experiences"
            :key="exp.period"
            class="timeline-item relative pl-8 md:pl-0"
            :class="index % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-auto'"
          >
            <!-- Dot -->
            <div
              class="absolute left-0 md:left-1/2 top-0 w-4 h-4 rounded-full transform -translate-x-1/2 z-10"
              :class="exp.current ? 'bg-primary-500 animate-pulse shadow-lg shadow-primary-500/50' : 'bg-dark-700 border-2 border-primary-500'"
            />

            <!-- Content card -->
            <div
              class="glass rounded-2xl p-6 md:p-8 hover:border-primary-500/30 transition-all duration-500"
              :class="index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'"
            >
              <!-- Period badge -->
              <span class="inline-block px-3 py-1 text-xs font-mono text-primary-400 bg-primary-500/10 rounded-full mb-4">
                {{ exp.period }}
              </span>

              <!-- Title & Company -->
              <h3 class="text-xl font-bold text-dark-50 mb-1">
                {{ exp.title }}
              </h3>
              <p class="text-primary-400 font-medium mb-4">
                {{ exp.company }}
              </p>

              <!-- Description -->
              <p class="text-dark-400 mb-4 text-left">
                {{ exp.description }}
              </p>

              <!-- Highlights -->
              <div class="flex flex-wrap gap-2" :class="index % 2 === 0 ? 'md:justify-end' : ''">
                <span
                  v-for="highlight in exp.highlights"
                  :key="highlight"
                  class="px-3 py-1 text-xs font-medium bg-dark-800 text-dark-300 rounded-full"
                >
                  {{ highlight }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Download CV button -->
      <div class="text-center mt-16">
        <a
          href="#contact"
          class="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-dark-700 text-dark-200 font-semibold hover:border-primary-500 hover:text-primary-400 transition-all duration-300 hover-lift group"
          @click.prevent="() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })"
        >
          <svg class="w-5 h-5 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Demander mon CV complet
        </a>
      </div>
    </div>
  </section>
</template>
