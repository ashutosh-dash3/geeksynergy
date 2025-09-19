export function isValidEmail(email) {
  if (!email) return false
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function isValidPhone(phone) {
  if (!phone) return false
  return /^\d{10}$/.test(phone)
}

export function isValidName(name) {
  if (!name) return false
  return /^[A-Za-z ]{2,}$/.test(name)
}


