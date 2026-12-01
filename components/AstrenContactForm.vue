<script setup lang="ts">
const form = reactive({ name: '', email: '', message: '', website: '' })
const startedAt = ref(0)
onMounted(() => { startedAt.value = Date.now() })
const sending = ref(false)
const sent = ref(false)
const error = ref('')
const { data: delivery } = await useFetch('/api/contact-status')
async function submit() {
  if (sending.value) return
  sending.value = true; error.value = ''
  try {
    const result = await $fetch('/api/contact', { method: 'POST', body: { ...form, startedAt: startedAt.value }, timeout: 25000 })
    sent.value = result.sent === true
    if (sent.value) window.dispatchEvent(new Event('portfolio:contact-sent'))
  } catch (failure: any) { error.value = failure?.data?.statusMessage || 'L’envoi a échoué. Votre message est conservé. Vous pouvez aussi utiliser le lien email.' }
  finally { sending.value = false }
}
</script>
<template>
  <div class="contact-form-panel">
    <div v-if="sent" class="contact-success" role="status"><span aria-hidden="true">✦</span><h3>Le premier pas est fait.</h3><p>Votre demande a été transmise au service d’envoi. Merci pour votre message !</p></div>
    <form v-else class="contact-form" @submit.prevent="submit">
      <p v-if="!delivery?.available" class="contact-form-hint">Le formulaire sera bientôt disponible. Pour me contacter dès maintenant, <a href="mailto:florent.huitric@gmail.com" style="text-decoration:underline">écrivez-moi par email</a>.</p>
      <div class="contact-fields"><div><label for="contact-name">Votre nom</label><input id="contact-name" v-model="form.name" name="name" autocomplete="name" required minlength="2" maxlength="100" placeholder="Comment vous appelez-vous ?"></div><div><label for="contact-email">Votre email</label><input id="contact-email" v-model="form.email" name="email" type="email" autocomplete="email" required maxlength="254" placeholder="vous@exemple.fr"></div></div>
      <div><label for="contact-message">Ce que vous imaginez</label><textarea id="contact-message" v-model="form.message" name="message" required minlength="20" maxlength="5000" rows="5" placeholder="Votre idée, vos besoins, vos questions…" /></div>
      <div class="contact-honeypot" aria-hidden="true"><label for="contact-website">Site web</label><input id="contact-website" v-model="form.website" tabindex="-1" autocomplete="off"></div>
      <p v-if="error" role="alert" class="contact-form-error">{{ error }}</p>
      <button class="button button-gold" type="submit" :disabled="sending || !delivery?.available">{{ sending ? 'Envoi en cours…' : delivery?.available ? 'Envoyer ma demande' : 'Envoi bientôt disponible' }} <span aria-hidden="true">↗</span></button>
      <p class="contact-form-hint">Votre nom, votre email et votre message servent uniquement à vous répondre. Aucun ajout à une liste de diffusion.</p>
    </form>
  </div>
</template>
