<script setup lang="ts">
const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
})

// Anti-spam : champ piège invisible + heure d'affichage du formulaire
const website = ref('')
const startedAt = ref(0)

const isSubmitting = ref(false)
const submitStatus = ref<'idle' | 'success' | 'error'>('idle')
const errorMessage = ref('')

const contactInfo = [
  {
    icon: 'email',
    label: 'Email',
    value: 'florent.huitric@gmail.com',
    href: 'mailto:florent.huitric@gmail.com'
  },
  {
    icon: 'location',
    label: 'Localisation',
    value: 'Bretagne, France',
    href: null
  },
  {
    icon: 'availability',
    label: 'Statut',
    value: 'En poste chez Maison Cadiou',
    href: null
  }
]

const handleSubmit = async () => {
  isSubmitting.value = true
  errorMessage.value = ''
  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: { ...form, website: website.value, startedAt: startedAt.value }
    })
    submitStatus.value = 'success'
    setTimeout(() => {
      form.name = ''
      form.email = ''
      form.subject = ''
      form.message = ''
      submitStatus.value = 'idle'
      startedAt.value = Date.now()
    }, 3000)
  } catch (err: unknown) {
    submitStatus.value = 'error'
    const status = (err as { statusCode?: number })?.statusCode
    errorMessage.value = status === 429
      ? 'Trop de messages envoyés. Réessayez dans quelques minutes.'
      : "L'envoi a échoué. Écrivez-moi directement à florent.huitric@gmail.com."
  } finally {
    isSubmitting.value = false
  }
}

onMounted(() => {
  startedAt.value = Date.now()

  const { gsap } = useGsap()

  gsap.from('.contact-card', {
    scrollTrigger: {
      trigger: '#contact',
      start: 'top 75%',
      toggleActions: 'play none none reverse'
    },
    y: 60,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: 'power3.out'
  })
})
</script>

<template>
  <section id="contact" class="relative py-32 overflow-hidden">
    <!-- Background -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-500/5 rounded-full blur-[150px]" />

    <div class="container mx-auto px-6 relative z-10">
      <!-- Section header -->
      <div class="text-center mb-20">
        <span class="inline-block text-primary-400 font-mono text-sm tracking-wider mb-4">
          // TRAVAILLONS ENSEMBLE
        </span>
        <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold text-dark-50 mb-6">
          Me <span class="gradient-text">contacter</span>
        </h2>
        <p class="text-dark-400 text-lg max-w-2xl mx-auto">
          Vous avez un projet en tête ? Discutons-en ! Je suis toujours
          enthousiaste à l'idée de relever de nouveaux défis.
        </p>
      </div>

      <div class="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        <!-- Contact info -->
        <div class="space-y-6">
          <div
            v-for="info in contactInfo"
            :key="info.label"
            class="contact-card glass rounded-2xl p-6 hover:border-primary-500/30 transition-colors duration-500"
          >
            <div class="flex items-start gap-4">
              <!-- Icon -->
              <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-purple-500/20 flex items-center justify-center flex-shrink-0">
                <svg v-if="info.icon === 'email'" class="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <svg v-else-if="info.icon === 'location'" class="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <svg v-else class="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>

              <div>
                <p class="text-dark-500 text-sm mb-1">{{ info.label }}</p>
                <a
                  v-if="info.href"
                  :href="info.href"
                  class="text-dark-50 font-medium hover:text-primary-400 transition-colors"
                >
                  {{ info.value }}
                </a>
                <p v-else class="text-dark-50 font-medium">
                  {{ info.value }}
                </p>
              </div>
            </div>
          </div>

          <!-- Social links -->
          <div class="contact-card glass rounded-2xl p-6">
            <p class="text-dark-500 text-sm mb-4">Retrouvez-moi sur</p>
            <div class="flex gap-4">
              <a
                href="https://github.com/FlorentHuitric"
                target="_blank"
                rel="noopener noreferrer"
                class="w-12 h-12 rounded-xl bg-dark-800 flex items-center justify-center text-dark-400 hover:bg-primary-500/20 hover:text-primary-400 transition-all duration-300"
              >
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/florent-huitric-1616aa93/"
                target="_blank"
                rel="noopener noreferrer"
                class="w-12 h-12 rounded-xl bg-dark-800 flex items-center justify-center text-dark-400 hover:bg-primary-500/20 hover:text-primary-400 transition-all duration-300"
              >
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        <!-- Contact form -->
        <div class="contact-card glass rounded-2xl p-8">
          <form @submit.prevent="handleSubmit" class="space-y-6">
            <!-- Champ piège : invisible pour un humain, rempli par les bots -->
            <div class="absolute -left-[9999px] w-px h-px overflow-hidden" aria-hidden="true">
              <label for="website">Ne pas remplir</label>
              <input id="website" v-model="website" type="text" name="website" tabindex="-1" autocomplete="off">
            </div>

            <div class="grid md:grid-cols-2 gap-6">
              <div>
                <label for="name" class="block text-dark-300 text-sm mb-2">Nom</label>
                <input
                  id="name"
                  v-model="form.name"
                  type="text"
                  required
                  class="w-full px-4 py-3 rounded-xl bg-dark-800 border border-dark-700 text-dark-50 placeholder-dark-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all"
                  placeholder="Votre nom"
                >
              </div>
              <div>
                <label for="email" class="block text-dark-300 text-sm mb-2">Email</label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  required
                  class="w-full px-4 py-3 rounded-xl bg-dark-800 border border-dark-700 text-dark-50 placeholder-dark-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all"
                  placeholder="votre@email.com"
                >
              </div>
            </div>

            <div>
              <label for="subject" class="block text-dark-300 text-sm mb-2">Sujet</label>
              <input
                id="subject"
                v-model="form.subject"
                type="text"
                required
                class="w-full px-4 py-3 rounded-xl bg-dark-800 border border-dark-700 text-dark-50 placeholder-dark-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all"
                placeholder="Sujet de votre message"
              >
            </div>

            <div>
              <label for="message" class="block text-dark-300 text-sm mb-2">Message</label>
              <textarea
                id="message"
                v-model="form.message"
                required
                rows="5"
                class="w-full px-4 py-3 rounded-xl bg-dark-800 border border-dark-700 text-dark-50 placeholder-dark-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all resize-none"
                placeholder="Décrivez votre projet ou votre demande..."
              />
            </div>

            <button
              type="submit"
              :disabled="isSubmitting"
              class="w-full py-4 rounded-xl bg-gradient-to-r from-primary-500 to-purple-500 text-white font-semibold hover:shadow-lg hover:shadow-primary-500/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <svg v-if="isSubmitting" class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <svg v-else-if="submitStatus === 'success'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              <span>
                {{ isSubmitting ? 'Envoi en cours...' : submitStatus === 'success' ? 'Message envoyé !' : 'Envoyer le message' }}
              </span>
            </button>
            <p v-if="submitStatus === 'error'" role="alert" class="text-sm text-red-400 text-center">
              {{ errorMessage }}
            </p>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
