import { describe, it, expect } from 'vitest'
import { validateLoginForm } from '@/utils/validators'

describe('validateLoginForm', () => {
  it('يرجع صحيح لبيانات سليمة', () => {
    const result = validateLoginForm({ email: 'test@test.com', password: '123456' })
    expect(result.isValid).toBe(true)
    expect(result.errors.email).toBeUndefined()
    expect(result.errors.password).toBeUndefined()
  })

  it('يرجع خطأ لبريد إلكتروني فارغ', () => {
    const result = validateLoginForm({ email: '', password: '123456' })
    expect(result.isValid).toBe(false)
    expect(result.errors.email).toBe('البريد الإلكتروني مطلوب')
  })

  it('يرجع خطأ لبريد إلكتروني غير صحيح', () => {
    const result = validateLoginForm({ email: 'notanemail', password: '123456' })
    expect(result.isValid).toBe(false)
    expect(result.errors.email).toBe('صيغة البريد الإلكتروني غير صحيحة')
  })

  it('يرجع خطأ لكلمة مرور فارغة', () => {
    const result = validateLoginForm({ email: 'test@test.com', password: '' })
    expect(result.isValid).toBe(false)
    expect(result.errors.password).toBe('كلمة المرور مطلوبة')
  })

  it('يرجع خطأ لكلمة مرور أقل من 6 أحرف', () => {
    const result = validateLoginForm({ email: 'test@test.com', password: '123' })
    expect(result.isValid).toBe(false)
    expect(result.errors.password).toBe('يجب أن تكون كلمة المرور 6 أحرف على الأقل')
  })

  it('يرجع خطأين لبيانات فارغة', () => {
    const result = validateLoginForm({ email: '', password: '' })
    expect(result.isValid).toBe(false)
    expect(result.errors.email).toBeTruthy()
    expect(result.errors.password).toBeTruthy()
  })
})
