<script setup lang="ts">
useHead({
  title: 'Florent Huitric - Développeur Web Fullstack',
  meta: [
    { name: 'description', content: 'Portfolio de Florent Huitric - Développeur Web Fullstack freelance spécialisé en Vue.js, Nuxt, Node.js. Créateur de Worduel et Kostum.' }
  ]
})
</script>

<template>
  <div>
    <!-- Three.js Particles Background -->
    <ClientOnly>
      <ParticlesBackground />
    </ClientOnly>

    <!-- Hero Section -->
    <HeroSection />

    <!-- Projects Section -->
    <ProjectsSection />

    <!-- Skills Section -->
    <SkillsSection />

    <!-- Experience Section -->
    <ExperienceSection />

    <!-- Contact Section -->
    <ContactSection />
  </div>
</template>
