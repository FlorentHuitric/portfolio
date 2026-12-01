<script setup lang="ts">
import { projects, projectPath } from '~/data/projects'
const route = useRoute()
const project = projects.find(item => projectPath(item.key) === '/projets/' + route.params.slug)
if (!project) throw createError({ statusCode: 404, statusMessage: 'Projet introuvable' })
const titles: Record<string,string> = { vbcq: 'VBCQ — refonte du site de volley corpo', worduel: 'Worduel — jeu de mots multijoueur en temps réel', kostum: 'Kostum — développement web pour Maison Cadiou', volley: '48h Volley — plateforme de tournoi', paris: 'Paris Entre Amis — application de pronostics' }
const context: Record<string,{need:string;focus:string;features:string[]}> = {
 vbcq: { need: 'Faire vivre un championnat associatif sur le web, avec des informations utiles aux joueurs, aux capitaines et au public. Une rencontre doit pouvoir être suivie depuis un téléphone, et les classements doivent rester compréhensibles au fil de la saison.', focus: 'La saisie des scores sur mobile, les autorisations des capitaines et la lecture des classements sont au centre de cette refonte. La feuille de match préparée hors connexion accompagne aussi les équipes dans les salles où le réseau est faible.', features: ['Scores en direct et feuilles de match mobiles', 'Classements, groupes et archives de saisons', 'Espaces capitaines et gestion des reports', 'Pronostics et vie des équipes'] },
 worduel: { need: 'Transformer un jeu de mots en une expérience partagée : trouver un adversaire, jouer un duel et suivre sa progression dans le classement.', focus: 'Réalisé avec des collègues en formation, Worduel est un projet collectif qui conserve sa propre identité graphique. Le temps réel structure cette application. React porte l’interface ; GraphQL, Apollo et WebSocket participent aux échanges nécessaires au jeu multijoueur. Le projet est déployé avec Docker.', features: ['Duels de mots entre joueurs', 'Matchmaking', 'Classements', 'Échanges en temps réel'] },
 kostum: { need: 'Accompagner la découverte de menuiseries extérieures, depuis le catalogue de la marque jusqu’à la mise en relation avec un installateur.', focus: 'Cette contribution s’inscrit dans mon travail au sein de Maison Cadiou et dans un projet collectif. Laravel, PHP et Alpine.js font partie de l’environnement technique du site.', features: ['Catalogue de produits', 'Configuration de produits', 'Recherche d’installateurs', 'Parcours de site de marque'] },
 volley: { need: 'Réunir les démarches et les informations d’un tournoi de volley : inscrire une équipe, payer sa participation et retrouver les contenus de l’événement.', focus: 'Laravel et Vue, reliés par Inertia, portent cette plateforme. Stripe intervient pour le paiement. Les fonctions accessibles aux joueurs et aux organisateurs sont adaptées à leurs rôles.', features: ['Inscription des équipes', 'Paiement avec Stripe', 'Galerie de photos et blog', 'Espaces joueurs et organisateurs'] },
 paris: { need: 'Prolonger les échanges autour de la Ligue 1 par un jeu de pronostics entre amis, avec des scores à deviner et une progression à suivre.', focus: 'Next.js, React, TypeScript et Supabase composent l’environnement du projet. Les pronostics, les tokens, les statistiques et les deux classements constituent les principaux éléments de l’application.', features: ['Pronostics et scores exacts', 'Système de tokens', 'Double classement', 'Statistiques des équipes'] }
}
const content = context[project.key]!
const path = projectPath(project.key)
usePortfolioSeo(titles[project.key] + ' | Florent Huitric', project.description, path, [
 { '@type': 'CreativeWork', '@id': portfolioOrigin + path + '#project', name: project.name, description: project.description, url: portfolioOrigin + path, inLanguage: 'fr-FR', contributor: { '@id': portfolioOrigin + '/#florent' }, about: project.tags, isBasedOn: project.url },
 { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Accueil', item: portfolioOrigin }, { '@type': 'ListItem', position: 2, name: project.name, item: portfolioOrigin + path }] }
])
</script>
<template>
 <article v-if="project" class="editorial-page wrap">
  <nav class="breadcrumbs" aria-label="Fil d’Ariane"><NuxtLink to="/#projects">Les projets</NuxtLink><span aria-hidden="true">/</span><span>{{ project.name }}</span></nav>
  <p class="eyebrow">{{ project.type }}</p><h1>{{ project.name }}<br><em>{{ project.line }}</em></h1>
  <p class="editorial-lead">{{ project.description }}</p>
  <ul class="project-tags" aria-label="Technologies"><li v-for="tag in project.tags" :key="tag">{{ tag }}</li></ul>
  <div class="editorial-columns"><section><h2>Le besoin.</h2><p>{{ content.need }}</p><h2>Le travail technique.</h2><p>{{ content.focus }}</p></section><aside><h2>Au cœur du projet.</h2><ul class="feature-list"><li v-for="feature in content.features" :key="feature">{{ feature }}</li></ul><p v-if="project.key==='kostum'" class="credit-note">Contribution au sein de Maison Cadiou, dans un travail d’équipe.</p><a class="button button-gold" :href="project.url" :data-project="project.key" target="_blank" rel="noopener noreferrer">Visiter {{ project.name }} <span aria-hidden="true">↗</span></a></aside></div>
  <section class="editorial-cta"><p class="eyebrow">VOTRE PROJET</p><h2>Une idée à <em>concrétiser ?</em></h2><p>Je suis Florent Huitric, développeur web freelance en Bretagne. Parlons de votre site ou application, en Bretagne ou à distance.</p><NuxtLink class="button button-gold" to="/#contact">Parlons de votre projet <span aria-hidden="true">↗</span></NuxtLink><NuxtLink class="text-link" to="/developpement-web-bretagne">Découvrir mon approche →</NuxtLink></section>
  <nav class="related-projects" aria-label="Autres projets"><NuxtLink v-for="other in projects.filter(item=>item.key!==project.key)" :key="other.key" :to="projectPath(other.key)">{{ other.name }} →</NuxtLink></nav>
 </article>
</template>
