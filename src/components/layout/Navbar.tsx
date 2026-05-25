import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { toast } from 'sonner'

const Navbar = () => {
  const { logout } = useAuth()
  const navigate   = useNavigate()

  const handleLogout = () => {
    logout()
    toast.success('تم تسجيل الخروج بنجاح')
    navigate('/login', { replace: true })
  }

  return (
    <header className="navbar" role="banner">
      <div className="navbar__inner">
        {/* Brand */}
        <div className="navbar__brand">
          <div className="navbar__logo-wrap" aria-hidden="true">⬡</div>
          <div>
            <div className="navbar__title">Dashboard Pro</div>
            <div className="navbar__subtitle">لوحة التحكم</div>
          </div>
        </div>

        {/* Right Side */}
        <div className="navbar__right">
          <span className="navbar__badge">متصل</span>
          <button
            onClick={handleLogout}
            className="btn btn--ghost btn--sm"
            aria-label="تسجيل الخروج من التطبيق"
          >
            <span>خروج</span>
            <span className="btn__icon" aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
