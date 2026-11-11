import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'
import { Resend } from 'resend'

import { createContactHandler } from './_contact/handler.js'

function requiredEnv(name: string): string {
  const value = process.env[name]
  if (!value) throw new Error(`Variable d'environnement manquante : ${name}`)
  return value
}

const redis = Redis.fromEnv()
const perIpLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, '1 h'),
  prefix: 'contact',
})
const dailyLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.fixedWindow(50, '1 d'),
  prefix: 'contact-daily',
})
const resend = new Resend(requiredEnv('RESEND_API_KEY'))
const from = requiredEnv('CONTACT_FROM_EMAIL')
const to = requiredEnv('CONTACT_TO_EMAIL')

export const POST = createContactHandler({
  isAllowed: async (ip) => (await perIpLimit.limit(ip)).success,
  isUnderDailyLimit: async () => (await dailyLimit.limit('site')).success,
  // Vérifié dans resend 6.38 : send ne lève pas d'erreur, il la renvoie dans `error`, et ne la
  // journalise pas hors mode debug. Seul son nom est journalisé, jamais les données du visiteur.
  sendEmail: async (email) => {
    const { error } = await resend.emails.send({ from, to, ...email })
    if (error) console.error('contact : Resend a refusé l’envoi', error.name)
    return error === null
  },
  now: () => new Date(),
})
