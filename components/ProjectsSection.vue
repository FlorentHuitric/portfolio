<script setup lang="ts">
const projects = [
  {
    title: 'Worduel',
    description: 'Un jeu de mots multijoueur en temps réel inspiré de Wordle. Affrontez vos amis dans des duels de vocabulaire palpitants avec un système de matchmaking et de classement.',
    image: '/projects/worduel.png',
    tags: ['React', 'GraphQL', 'WebSocket', 'Apollo', 'Docker'],
    link: 'https://worduel.fr',
    gradient: 'bg-gradient-to-br from-emerald-500/30 via-teal-500/20 to-cyan-500/30'
  },
  {
    title: 'Kostum',
    description: 'Site vitrine pour une marque bretonne de menuiseries extérieures sur-mesure. Configurateurs 3D interactifs, catalogue produits et mise en relation avec des installateurs experts.',
    image: '/projects/kostum.png',
    tags: ['Laravel', 'PHP', 'Alpine.js'],
    link: 'https://kostum.fr',
    gradient: 'bg-gradient-to-br from-amber-500/30 via-orange-500/20 to-red-500/30'
  },
  {
    title: '48h Volley',
    description: 'Plateforme complète pour un tournoi de volley-ball : inscription d\'équipes avec paiement Stripe, galerie photos interactive, blog et dashboard multi-rôles pour joueurs et organisateurs.',
    image: '/projects/48hvolley.png',
    tags: ['Laravel', 'Vue.js', 'Inertia.js', 'Tailwind CSS', 'Stripe'],
    link: 'https://48hvolley.cloud',
    gradient: 'bg-gradient-to-br from-blue-500/30 via-indigo-500/20 to-violet-500/30'
  },
  {
    title: 'Paris Entre Amis',
    description: 'Application de paris sportifs entre amis sur la Ligue 1. Système de tokens, prédictions de scores exacts, double classement et statistiques avancées des équipes.',
    image: '/projects/paris-entre-amis.png',
    tags: ['Next.js', 'React', 'Supabase', 'Tailwind CSS', 'TypeScript'],
    link: 'https://bet.florent-huitric.fr',
    gradient: 'bg-gradient-to-br from-green-500/30 via-lime-500/20 to-yellow-500/30'
  }
]

const sectionRef = ref<HTMLElement | null>(null)

onMounted(() => {
  const { gsap, ScrollTrigger } = useGsap()

  // Animate section title
  gsap.from('.projects-title', {
    scrollTrigger: {
      trigger: '.projects-title',
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    },
    y: 50,
    opacity: 0,
    duration: 1,
    ease: 'power3.out'
  })

  // Animate project cards with stagger
  gsap.from('.project-card', {
    scrollTrigger: {
      trigger: '.projects-grid',
      start: 'top 75%',
      toggleActions: 'play none none reverse'
    },
    y: 80,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: 'power3.out'
  })
})
</script>

<template>
  <section
    id="projects"
    ref="sectionRef"
    class="relative py-32 overflow-hidden"
  >
    <!-- Background decoration -->
    <div class="absolute top-1/2 left-0 w-[400px] h-[400px] bg-primary-500/10 rounded-full blur-[100px] -translate-x-1/2" />
    <div class="absolute bottom-0 right-0 w-[300px] h-[300px] bg-purple-500/10 rounded-full blur-[80px] translate-x-1/2" />

    <div class="container mx-auto px-6 relative z-10">
      <!-- Section header -->
      <div class="text-center mb-20">
        <span class="projects-title inline-block text-primary-400 font-mono text-sm tracking-wider mb-4">
          // MES RÉALISATIONS
        </span>
        <h2 class="projects-title text-4xl md:text-5xl lg:text-6xl font-bold text-dark-50 mb-6">
          Projets <span class="gradient-text">récents</span>
        </h2>
        <p class="projects-title text-dark-400 text-lg max-w-2xl mx-auto">
          Découvrez mes dernières créations. Chaque projet est une opportunité
          d'explorer de nouvelles technologies et de repousser les limites du possible.
        </p>
      </div>

      <!-- Projects grid -->
      <div class="projects-grid grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <ProjectCard
          v-for="(project, index) in projects"
          :key="project.title"
          :project="project"
          :index="index"
        />
      </div>

      <!-- More projects CTA -->
      <div class="text-center mt-16">
        <p class="text-dark-500 mb-4">D'autres projets arrivent bientôt...</p>
        <div class="flex justify-center gap-2">
          <span class="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
          <span class="w-2 h-2 bg-primary-500/60 rounded-full animate-pulse" style="animation-delay: 0.2s" />
          <span class="w-2 h-2 bg-primary-500/30 rounded-full animate-pulse" style="animation-delay: 0.4s" />
        </div>
      </div>
    </div>
  </section>
</template>
