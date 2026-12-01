<script setup lang="ts">
import { projects, projectPath } from '~/data/projects'
usePortfolioSeo('Florent Huitric — Développeur web freelance en Bretagne', 'Développeur web freelance en Bretagne et à distance. Sites, refontes et applications Laravel, Vue, Nuxt et React. Découvrez mes projets et parlons du vôtre.', '/', [{
  '@type': 'ItemList', name: 'Projets de développement web de Florent Huitric',
  itemListElement: projects.map((project, index) => ({ '@type': 'ListItem', position: index + 1, name: project.name, url: portfolioOrigin + projectPath(project.key) }))
}])
</script>
<template><AstrenHome /></template>
