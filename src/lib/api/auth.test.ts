import { AuthApiError } from '@supabase/supabase-js'
import { describe, expect, test } from 'vitest'

import { isWrongPassword } from '@/lib/api/auth'

describe('isWrongPassword', () => {
  test('reconnaît un email ou un mot de passe refusé par Supabase', () => {
    const invalidCredentialsError = new AuthApiError('Invalid login credentials', 400, 'invalid_credentials')

    expect(isWrongPassword(invalidCredentialsError)).toBe(true)
  })

  test('ne confond pas une autre erreur de connexion avec un mauvais mot de passe', () => {
    const rateLimitError = new AuthApiError('Request rate limit reached', 429, 'over_request_rate_limit')

    expect(isWrongPassword(rateLimitError)).toBe(false)
  })
})
