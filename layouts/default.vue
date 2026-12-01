<script setup lang="ts">
const menu = ref<HTMLDialogElement | null>(null)
const trigger = ref<HTMLButtonElement | null>(null)
const opened = ref(false)
const privacyOpen = useState('analytics-preferences-open', () => false)
const analyticsEnabled = useAnalyticsEnabled()
const nav = [{ href: '/#projects', label: 'Les projets' }, { href: '/#skills', label: 'L’approche' }, { href: '/#experience', label: 'Le parcours' }]
const closeMenu = () => { menu.value?.close(); opened.value = false; document.documentElement.style.overflow = ''; trigger.value?.focus() }
const openMenu = () => { menu.value?.showModal(); opened.value = true; document.documentElement.style.overflow = 'hidden' }
onBeforeUnmount(() => { if (import.meta.client) document.documentElement.style.overflow = '' })
</script>
<template>
  <div class="astren-site">
    <a class="skip-link" href="#main">Aller au contenu</a>
    <header class="site-nav">
      <div class="nav-inner wrap">
        <a class="wordmark" href="/#hero" aria-label="Astren Orison — accueil"><RegardLogo/><span>ASTREN<em>orison</em></span></a>
        <nav class="desktop-nav" aria-label="Navigation principale"><a v-for="item in nav" :key="item.href" :href="item.href">{{ item.label }}</a></nav>
        <a class="nav-contact" href="/#contact">Parlons de votre projet <span aria-hidden="true">↗</span></a>
        <ThemeSwitch />
        <button ref="trigger" class="menu-trigger" :aria-expanded="opened" aria-controls="mobile-navigation" aria-label="Ouvrir le menu" @click="openMenu"><span></span><span></span></button>
      </div>
    </header>
    <dialog id="mobile-navigation" ref="menu" class="mobile-navigation" aria-label="Navigation" @cancel.prevent="closeMenu">
      <div class="mobile-nav-top"><span class="eyebrow">ASTREN · ORISON</span><button aria-label="Fermer le menu" @click="closeMenu">✕</button></div>
      <p class="mobile-nav-caption">Entrez dans l’atelier.</p>
      <nav><a v-for="(item,index) in nav" :key="item.href" :href="item.href" @click="closeMenu"><small>0{{ index+1 }}</small>{{ item.label }}<span>↗</span></a><a href="/#contact" @click="closeMenu"><small>04</small>Me contacter<span>↗</span></a></nav>
      <p class="mobile-nav-note">Florent Huitric<br>Développeur web · Bretagne, France</p>
    </dialog>
    <AnalyticsConsent /><main id="main"><slot /></main>
    <footer class="site-footer wrap"><a class="wordmark" href="/#hero" aria-label="Retour en haut"><RegardLogo/><span>ASTREN<em>orison</em></span></a><p>Un peu de nuit. Beaucoup d’attention.</p><div><NuxtLink to="/confidentialite">Confidentialité</NuxtLink><button v-if="analyticsEnabled" class="privacy-settings" @click="privacyOpen = true">Mesure d’audience</button><span>© {{ new Date().getFullYear() }} Florent Huitric</span><a href="https://github.com/FlorentHuitric" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/florent-huitric-1616aa93/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></div></footer>
  </div>
</template>
