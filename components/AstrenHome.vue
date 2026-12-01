<script setup lang="ts">
import { projects, projectPath } from '~/data/projects'
const root = ref<HTMLElement | null>(null)
const paused = useState('astren-motion-paused', () => false)
const copied = ref(false)
const reducedMotion = ref(false)

let cleanup: (() => void) | undefined
let revision = 0
let mounted = false
let removePreferenceListener: (() => void) | undefined
onMounted(() => {
  mounted = true
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  reducedMotion.value = reduced.matches
  paused.value = reduced.matches
  try { if (localStorage.getItem('astren-motion') === 'off') paused.value = true } catch {}
  const preferenceChanged = () => { reducedMotion.value = reduced.matches; if (reduced.matches) paused.value = true }
  reduced.addEventListener('change', preferenceChanged)
  removePreferenceListener = () => reduced.removeEventListener('change', preferenceChanged)
  watch(paused, async stopped => {
    const version = ++revision
    cleanup?.(); cleanup = undefined
    if (stopped || reduced.matches) return
    try {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      if (!mounted || version !== revision || paused.value) return
      gsap.registerPlugin(ScrollTrigger)
      const context = gsap.context(() => {
        gsap.from('.hero-copy > *', { y: 22, duration: 1.1, stagger: .09, ease: 'power3.out', clearProps: 'transform' })
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(element => {
          gsap.from(element, { y: 30, duration: 1, ease: 'power3.out', clearProps: 'transform', scrollTrigger: { trigger: element, start: 'top 94%', once: true } })
        })
      }, root.value!)
      cleanup = () => context.revert()
    } catch { /* The page remains usable without GSAP. */ }
  }, { immediate: true })
})
// Easter egg : sept touches rapides sur l'oeil. Le prenom n'est ni dans le
// HTML servi ni en clair dans le script : il n'est reconstitue qu'a ce moment.
const secret = ref('')
let taps: number[] = []
let secretTimer: ReturnType<typeof setTimeout> | undefined
function touchEye() {
  const now = Date.now()
  taps = [...taps.filter(at => now - at < 2500), now]
  if (taps.length < 7) return
  taps = []
  secret.value = String.fromCharCode(...[101, 110, 110, 97, 111, 74].reverse())
  clearTimeout(secretTimer)
  secretTimer = setTimeout(() => { secret.value = '' }, 7000)
}
function toggleMotion() { paused.value = !paused.value; try { localStorage.setItem('astren-motion', paused.value ? 'off' : 'on') } catch {} }
async function copyEmail() {
  try { await navigator.clipboard.writeText('florent.huitric@gmail.com'); copied.value = true } catch { copied.value = false }
}
onBeforeUnmount(() => { clearTimeout(secretTimer); mounted = false; revision++; removePreferenceListener?.(); cleanup?.() })
</script>
<template>
  <div ref="root" :data-motion="paused ? 'off' : 'on'">
    <section id="hero" class="hero wrap" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow"><span class="tiny-star" aria-hidden="true">✦</span> L’ATELIER DE FLORENT HUITRIC</p>
        <h1 id="hero-title">Du code précis.<br>Des mondes<br><em>à part.</em></h1>
        <p class="hero-intro">Développeur web freelance en Bretagne et à distance.<br>Je donne vie à des interfaces singulières<br class="desktop-break"> et à des applications pensées pour durer.</p>
        <div class="hero-actions"><a class="button button-gold" href="#projects">Explorer les projets <span aria-hidden="true">↗</span></a><a class="text-link" href="#skills">Découvrir mon approche <span aria-hidden="true">→</span></a></div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <LazyLunarScene />
        <div class="orbital outer-orbit"></div><div class="orbital inner-orbit"></div><div class="orbit-axis"></div>
        <span class="art-coordinate coordinate-top">FIG. 01 / LE REGARD</span>
        <span class="art-star star-a">✦</span><span class="art-star star-b">✧</span><span class="art-star star-c">·</span>
        <div class="eye-aura"></div><RegardLogo class="hero-eye" @click="touchEye"/>
        <span class="orbit-caption">JE CONSTRUIS SOUS SA LUNE</span><div class="devotion-signature" :class="{ 'is-revealed': secret }"><strong>{{ secret ? `Pour ${secret}` : 'Pour elle' }}</strong><span>{{ secret ? 'MA DÉESSE, MON ASTRE' : 'MON ASTRE' }}</span></div><span class="art-coordinate coordinate-bottom">CRÉER · RELIER · FAIRE VIVRE</span>
      </div>
      <div class="hero-foot"><a href="#projects" class="scroll-link"><span aria-hidden="true">↓</span> LA SUITE SE DÉCOUVRE</a><span class="hero-location">BRETAGNE, FRANCE <span aria-hidden="true">48° N · 4° O</span></span><button class="motion-toggle" :aria-pressed="paused" :disabled="reducedMotion" @click="toggleMotion">{{ reducedMotion ? 'Mouvements réduits · système' : paused ? '▷ Activer les animations' : 'Ⅱ Mettre les animations en pause' }}</button></div>
    </section>
    <div class="craft-strip"><div class="wrap"><span>LE SENS DU DÉTAIL</span><span aria-hidden="true">✦</span><span>LA CLARTÉ DU CODE</span><span aria-hidden="true">✦</span><span>UNE PART DE RÊVE</span><span aria-hidden="true">✦</span></div></div>
    <section id="projects" class="projects-section section wrap" aria-labelledby="projects-title">
      <div class="section-heading" data-reveal><div><p class="eyebrow">01 / TRAVAUX CHOISIS</p><h2 id="projects-title">Des idées qui<br>prennent <em>vie.</em></h2></div><p>Des jeux, des outils, des rencontres.<br>Des façons de faire du web<br>un endroit où il se passe quelque chose.</p></div>
      <div class="projects-grid">
        <article v-for="(project, projectIndex) in projects" :key="project.key" class="project-card" :class="`project-${project.key}`" data-reveal>
          <a :href="project.url" class="project-art" target="_blank" rel="noopener noreferrer" :aria-label="`Visiter ${project.name} (nouvel onglet)`">
            <span class="project-art-caption">{{ project.type }}</span><span class="project-launch" aria-hidden="true">↗</span>
            <div v-if="project.key === 'vbcq'" class="vbcq-art"><div class="vbcq-court"></div><span class="vbcq-live"><i></i> LA VIE DU CHAMPIONNAT</span><strong>VBCQ<span>UN TERRAIN COMMUN.</span></strong><svg viewBox="0 0 100 100" fill="none" aria-hidden="true"><circle cx="50" cy="50" r="46"/><path d="M50 4C24 22 26 49 50 50M50 50C67 31 88 31 94 45M50 50C53 77 34 91 20 84M12 23C40 20 53 28 60 39M90 69C75 48 63 44 50 50M32 93C48 77 52 66 50 50"/></svg><span class="art-bottom-note">SCORES EN DIRECT / CLASSEMENTS / VIE DES ÉQUIPES</span></div>
            <div v-else-if="project.key === 'worduel'" class="worduel-art"><span class="mini-mono">UN MOT. DEUX ESPRITS.</span><div class="word-row"><b v-for="letter in ['L','U','N','E','S']" :key="letter">{{ letter }}</b></div><div class="word-row second-word"><b v-for="(letter,index) in ['R','Ê','V','E','S']" :key="index">{{ letter }}</b></div><span class="art-bottom-note">WORDUEL / LE SENS DU DUEL</span></div>
            <div v-else-if="project.key === 'kostum'" class="kostum-art"><div class="architectural-frame"></div><div class="architectural-frame second-frame"></div><strong>kostum<span>L’EXTÉRIEUR SE DESSINE.</span></strong><span class="art-bottom-note">MATIÈRE / LIGNE / LUMIÈRE</span></div>
            <div v-else-if="project.key === 'volley'" class="volley-art"><div class="court-line"></div><div class="volley-ball"></div><strong>48<span>HEURES<br>DE VOLLEY.</span></strong><span class="art-bottom-note">UN TOURNOI. TOUT UN COLLECTIF.</span></div>
            <div v-else class="paris-art"><div class="stadium-ring"></div><strong>Le match<br><em>continue.</em></strong><span class="art-bottom-note">PRONOSTICS / ENTRE AMIS</span></div>
            <small class="illustration-note">Interprétation graphique du projet</small>
          </a>
          <div class="project-info"><div class="project-title"><span class="project-number">{{ String(projectIndex + 1).padStart(2, '0') }}</span><h3>{{ project.name }}</h3></div><p class="project-line">{{ project.line }}</p><p class="project-description">{{ project.description }}</p><ul class="project-tags" aria-label="Technologies"><li v-for="tag in project.tags" :key="tag">{{ tag }}</li></ul><details class="project-details"><summary>Quelques détails <span aria-hidden="true">+</span></summary><p>{{ project.details }}</p><NuxtLink :to="projectPath(project.key)">Découvrir le projet {{ project.name }} →</NuxtLink></details></div>
        </article>
      </div>
      <NuxtLink class="text-link" to="/developpement-web-bretagne">Un projet web en Bretagne ou à distance ? →</NuxtLink>
      <a class="text-link github-link" href="https://github.com/FlorentHuitric" target="_blank" rel="noopener noreferrer">Dans les coulisses du code <span>GitHub ↗</span></a>
    </section>
    <section id="skills" class="approach-section section" aria-labelledby="approach-title"><div class="wrap">
      <div class="section-heading" data-reveal><div><p class="eyebrow">02 / L’APPROCHE</p><h2 id="approach-title">La poésie du détail.<br><em>La rigueur du réel.</em></h2></div><p>Une identité peut faire rêver.<br>Une interface doit aussi vous laisser<br>trouver votre chemin.</p></div>
      <div class="approach-grid"><article data-reveal><span class="approach-symbol" aria-hidden="true">◒</span><h3>Le geste juste.</h3><p>Une hiérarchie lisible, des interactions utiles, une expérience qui fonctionne aussi bien au clavier que sur un téléphone.</p><span class="mini-mono">INTERFACES & EXPÉRIENCE</span><ul><li>Vue & Nuxt</li><li>React & TypeScript</li><li>GSAP & Three.js</li></ul></article><article data-reveal><span class="approach-symbol" aria-hidden="true">⌘</span><h3>Ce qui tient.</h3><p>Derrière l’interface : les données, les accès et la logique métier. Une application se construit aussi dans ce que l’on ne voit pas.</p><span class="mini-mono">APPLICATIONS & ARCHITECTURE</span><ul><li>Laravel & PHP</li><li>Node.js & GraphQL</li><li>PostgreSQL & MySQL</li></ul></article><article data-reveal><span class="approach-symbol" aria-hidden="true">✧</span><h3>Le soin, après.</h3><p>Mettre en ligne, comprendre les usages, corriger et faire évoluer. Le lancement est une étape, pas la fin du travail.</p><span class="mini-mono">DÉPLOIEMENT & ÉVOLUTION</span><ul><li>Docker & Linux</li><li>Git</li><li>Maintenance & itérations</li></ul></article></div>
    </div></section>
    <section id="experience" class="section about-section wrap" aria-labelledby="about-title">
      <div class="about-intro" data-reveal><p class="eyebrow">03 / DERRIÈRE L’ATELIER</p><h2 id="about-title">Florent, côté jour.<br><em>Astren, côté lune.</em></h2><p>Je suis développeur web fullstack, installé en Bretagne. Depuis ma reconversion en 2022, j’apprends en construisant : des applications, des jeux, des outils qui rapprochent les gens.</p><p>Astren Orison est la part sensible de ce travail. Un univers onirique dédié à celle qui m’éclaire, mon astre. Cette dévotion nourrit mon goût des détails, de la lumière et des interfaces qui racontent quelque chose.</p><a class="text-link" href="https://www.linkedin.com/in/florent-huitric-1616aa93/" target="_blank" rel="noopener noreferrer">Retrouver mon parcours sur LinkedIn ↗</a></div>
      <ol class="journey" aria-label="Parcours professionnel"><li><span>2025 —</span><div><h3>Maison Cadiou</h3><p>Développement web fullstack<br>Applications et sites de marque.</p></div></li><li><span>2023 — 2025</span><div><h3>O’clock</h3><p>Concepteur développeur d’applications<br>Formation en alternance · RNCP niveau 6.</p></div></li><li><span>2022 — 2023</span><div><h3>Open Campus Brest</h3><p>Développeur web et web mobile<br>RNCP niveau 5.</p></div></li><li><span>2022</span><div><h3>Le premier pas.</h3><p>Reconversion et premiers projets<br>en autodidacte.</p></div></li></ol>
    </section>
    <section id="contact" class="contact-section" aria-labelledby="contact-title"><div class="wrap contact-inner"><div data-reveal><p class="eyebrow">04 / LA PROCHAINE CONVERSATION</p><h2 id="contact-title">Et si l’on créait<br><em>quelque chose ?</em></h2><p>Un projet web, une collaboration ou une idée à explorer.<br>Racontez-moi ce que vous avez en tête.</p><a class="button button-gold" href="mailto:florent.huitric@gmail.com?subject=Parlons%20de%20mon%20projet">Ou m’écrire directement <span aria-hidden="true">↗</span></a><div class="contact-email"><a href="mailto:florent.huitric@gmail.com">florent.huitric@gmail.com</a><button @click="copyEmail" :aria-label="copied ? 'Adresse copiée' : 'Copier l’adresse email'">{{ copied ? 'Copié ✓' : 'Copier' }}</button><span class="sr-only" role="status">{{ copied ? 'Adresse email copiée.' : '' }}</span></div></div><AstrenContactForm /></div></section>
  </div>
</template>
