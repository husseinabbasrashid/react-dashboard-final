import { useState, useCallback } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { toast } from 'sonner'
import { useAuth } from '@/context/AuthContext'
import { loginUser } from '@/api/authApi'
import { validateLoginForm } from '@/utils/validators'
import type { LoginFormData, LoginFormErrors } from '@/types'

const INITIAL_FORM: LoginFormData   = { email: '', password: '' }
const INITIAL_ERRORS: LoginFormErrors = { email: '',  password: '' }

export const useLogin = () => {
  const navigate  = useNavigate()
  const location  = useLocation()
  const { login } = useAuth()

  const redirectTo = (location.state as { from?: { pathname?: string } })?.from?.pathname ?? '/dashboard'

  const [formData,  setFormData]  = useState<LoginFormData>(INITIAL_FORM)
  const [errors,    setErrors]    = useState<LoginFormErrors>(INITIAL_ERRORS)
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev)   => ({ ...prev, [name]: '' }))
  }, [])

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()

      const { errors: validationErrors, isValid } = validateLoginForm(formData)
      if (!isValid) {
        setErrors(validationErrors)
        return
      }

      setIsLoading(true)

      try {
        const { token } = await loginUser(formData)
        login(token)
        toast.success('تم تسجيل الدخول بنجاح')
        navigate(redirectTo, { replace: true })
      } catch (error: unknown) {
        const axiosError = error as { response?: { data?: { error?: string } } }
        const message = axiosError.response?.data?.error ?? 'حدث خطأ غير متوقع، حاول مرة أخرى'
        toast.error(message)
      } finally {
        setIsLoading(false)
      }
    },
    [formData, login, navigate, redirectTo]
  )

  return { formData, errors, isLoading, handleChange, handleSubmit }
}
