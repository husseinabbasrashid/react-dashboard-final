import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import InputField from '@/components/ui/InputField'

describe('InputField', () => {
  it('يعرض الـ label بشكل صحيح', () => {
    render(<InputField label="البريد الإلكتروني" name="email" />)
    expect(screen.getByText('البريد الإلكتروني')).toBeInTheDocument()
  })

  it('يعرض رسالة الخطأ عند وجودها', () => {
    render(<InputField label="البريد" name="email" error="البريد مطلوب" />)
    expect(screen.getByRole('alert')).toHaveTextContent('البريد مطلوب')
  })

  it('يضع aria-invalid عند وجود خطأ', () => {
    render(<InputField label="البريد" name="email" error="خطأ" />)
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('لا يعرض خطأ عند غيابه', () => {
    render(<InputField label="البريد" name="email" />)
    expect(screen.queryByRole('alert')).toBeNull()
  })
})
