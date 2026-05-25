import { useLogin } from '@/hooks/useLogin'
import InputField from '@/components/ui/InputField'

const LoginPage = () => {
  const {
    formData,
    errors,
    isLoading,
    handleChange,
    handleSubmit,
  } = useLogin()

  return (
    <main className="login-page" aria-label="صفحة تسجيل الدخول">
      {/* Ambient orbs */}
      <div className="orb orb--1" aria-hidden="true" />
      <div className="orb orb--2" aria-hidden="true" />
      <div className="orb orb--3" aria-hidden="true" />

      <div className="login-card">
        {/* Header */}
        <div className="login-card__header">
          <div className="login-card__logo" aria-hidden="true">⬡</div>
          <h1 className="login-card__title">مرحباً بك</h1>
          <p className="login-card__subtitle">سجّل دخولك للوصول إلى لوحة التحكم</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="login-card__form">
          <InputField
            label="البريد الإلكتروني"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            placeholder="example@email.com"
            autoComplete="email"
            disabled={isLoading}
          />

          <InputField
            label="كلمة المرور"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            placeholder="••••••••"
            autoComplete="current-password"
            disabled={isLoading}
          />

          <p className="login-card__hint">
            للتجربة: <strong>eve.holt@reqres.in</strong>&nbsp;/&nbsp;<strong>cityslicka</strong>
          </p>

          <button
            type="submit"
            className="btn btn--primary btn--full"
            disabled={isLoading}
            aria-busy={isLoading}
          >
            {isLoading ? (
              <>
                <span className="btn__spinner" aria-hidden="true" />
                <span>جاري التحقق...</span>
              </>
            ) : (
              'تسجيل الدخول'
            )}
          </button>
        </form>
      </div>
    </main>
  )
}

export default LoginPage
