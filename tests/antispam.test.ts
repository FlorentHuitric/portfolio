import { describe, expect, it } from 'vitest'
import { defang, evaluate, clean, type ContactPayload } from '../server/utils/antispam'

const NOW = 1_800_000_000_000

const legit = (over: Partial<ContactPayload> = {}): ContactPayload => ({
  name: 'Marie Le Gall',
  email: 'marie@boulangerie-legall.fr',
  message: 'Bonjour, je souhaite refaire le site de ma boulangerie à Quimper.',
  website: '',
  startedAt: NOW - 45_000,
  ...over
})

describe('evaluate', () => {
  it('accepte un message normal (sans sujet, comme le formulaire du site)', () => {
    expect(evaluate(legit(), NOW)).toEqual({ action: 'send', score: 0, suspicious: false })
  })

  it('ignore le spam reçu le 1er décembre 2026 (adresse .my.id + lien .online)', () => {
    const v = evaluate(legit({
      name: 'Jeffer Ogera',
      email: 'jeffer.ogera4261@probox.my.id',
      message: 'Quelle disponibilité et quel devis pour une refonte ? La demande est exposée ici : https://je-partage.online/fr/it/florent-huitric'
    }), NOW)
    expect(v.action).toBe('drop')
  })

  it('ignore si le champ piège est rempli', () => {
    expect(evaluate(legit({ website: 'http://spam.example' }), NOW).action).toBe('drop')
  })

  it('ignore un envoi en moins de 3 secondes', () => {
    expect(evaluate(legit({ startedAt: NOW - 1000 }), NOW).action).toBe('drop')
  })

  it('ignore un envoi sans horodatage', () => {
    expect(evaluate(legit({ startedAt: undefined }), NOW).action).toBe('drop')
  })

  it('rejette un formulaire resté ouvert plus de 6 heures', () => {
    expect(evaluate(legit({ startedAt: NOW - 7 * 60 * 60 * 1000 }), NOW)).toEqual({ action: 'reject', reason: 'expired' })
  })

  it('transmet mais signale un message avec un seul lien sur un domaine classique', () => {
    const v = evaluate(legit({ message: 'Mon site actuel : https://boulangerie-legall.fr, à refaire.' }), NOW)
    expect(v).toEqual({ action: 'send', score: 1, suspicious: true })
  })

  it('ignore un message avec plusieurs liens et un domaine à risque', () => {
    const v = evaluate(legit({ message: 'Voir https://a.example et https://b.xyz/promo pour les détails' }), NOW)
    expect(v.action).toBe('drop')
  })

  it('rejette un email invalide', () => {
    expect(evaluate(legit({ email: 'pas-un-email' }), NOW).action).toBe('reject')
  })
})

describe('clean / defang', () => {
  it('retire les retours à la ligne des champs sur une ligne (injection d’en-têtes)', () => {
    expect(clean('Nom\r\nBcc: x@y.z', 100)).toBe('Nom Bcc: x@y.z')
  })

  it('rend les liens non cliquables', () => {
    expect(defang('voir https://je-partage.online et www.test.fr'))
      .toBe('voir hxxps://je-partage.online et www[.]test.fr')
  })
})
