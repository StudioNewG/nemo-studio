export function normalizePhone(phone: string): string {
  return phone.replace(/[\s.-]/g, '')
}

export function formatPhone(normalizedPhone: string): string {
  return normalizedPhone.replace(/(\d{2})(?=\d)/g, '$1 ')
}
