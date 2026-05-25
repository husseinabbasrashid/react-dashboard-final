import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import UserCard from '@/components/ui/UserCard'
import type { User } from '@/types'

const mockUser: User = {
  id: 1,
  email: 'george@reqres.in',
  first_name: 'George',
  last_name: 'Bluth',
  avatar: 'https://reqres.in/img/faces/1-image.jpg',
}

describe('UserCard', () => {
  it('يعرض اسم المستخدم', () => {
    render(<UserCard user={mockUser} />)
    expect(screen.getByText('George Bluth')).toBeInTheDocument()
  })

  it('يعرض البريد الإلكتروني', () => {
    render(<UserCard user={mockUser} />)
    expect(screen.getByText('george@reqres.in')).toBeInTheDocument()
  })

  it('يعرض رقم المستخدم', () => {
    render(<UserCard user={mockUser} />)
    expect(screen.getByText('#1')).toBeInTheDocument()
  })

  it('يعرض الصورة مع alt صحيح', () => {
    render(<UserCard user={mockUser} />)
    const img = screen.getByRole('img')
    expect(img).toHaveAttribute('alt', 'George Bluth')
  })
})
