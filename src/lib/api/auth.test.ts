import { AuthApiError } from '@supabase/supabase-js'
import { describe, expect, test } from 'vitest'

import { isSignInLinkRateLimited } from '@/lib/api/auth'

describe('isSignInLinkRateLimited', () => {
  test('reconnaît la limite d’envoi d’emails de Supabase', () => {
    const rateLimitError = new AuthApiError('email rate limit exceeded', 429, 'over_email_send_rate_limit')

    expect(isSignInLinkRateLimited(rateLimitError)).toBe(true)
  })

  test('ne confond pas une autre erreur d’envoi avec la limite', () => {
    const invalidEmailError = new AuthApiError('Email address is invalid', 400, 'email_address_invalid')

    expect(isSignInLinkRateLimited(invalidEmailError)).toBe(false)
  })
})
