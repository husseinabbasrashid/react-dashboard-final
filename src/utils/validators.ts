import type { LoginFormData, ValidationResult, LoginFormErrors } from '@/types'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const validateLoginForm = ({ email, password }: LoginFormData): ValidationResult => {
  const errors = {} as LoginFormErrors

  if (!email.trim()) {
    errors.email = 'البريد الإلكتروني مطلوب'
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = 'صيغة البريد الإلكتروني غير صحيحة'
  }

  if (!password) {
    errors.password = 'كلمة المرور مطلوبة'
  } else if (password.length < 6) {
    errors.password = 'يجب أن تكون كلمة المرور 6 أحرف على الأقل'
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
  }
}
