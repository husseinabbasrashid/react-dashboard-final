import { memo } from 'react'
import Navbar from '@/components/layout/Navbar'
import UserCard from '@/components/ui/UserCard'
import { SkeletonGrid } from '@/components/ui/SkeletonCard'
import ErrorBoundary from '@/components/ui/ErrorBoundary'
import { useUsers } from '@/hooks/useUsers'

const DashboardPage = memo(() => {
  const { users, meta, currentPage, isLoading, error, goToPage, retry } = useUsers()

  return (
    <div className="dashboard-page">
      <Navbar />

      <main className="dashboard-main" aria-label="لوحة التحكم">

        {/* ── Hero ──────────────────────────────────────────── */}
        <section className="dashboard-hero glass">
          <div className="dashboard-hero__inner">
            <p className="dashboard-hero__eyebrow">
              <span></span>
              إدارة المستخدمين
            </p>
            <h1 className="dashboard-hero__title">
              {meta.total > 0 ? `${meta.total} مستخدم مسجّل` : 'لوحة التحكم'}
            </h1>
            <p className="dashboard-hero__meta">
              {meta.total > 0
                ? `عرض الصفحة ${meta.page} من أصل ${meta.totalPages} صفحات`
                : 'جاري تحميل بيانات المستخدمين...'}
            </p>
          </div>
          <div className="dashboard-hero__stats">
            <div className="stat-pill">
              <span className="stat-pill__value">{meta.total || '—'}</span>
              <span className="stat-pill__label">إجمالي</span>
            </div>
            <div className="stat-pill">
              <span className="stat-pill__value">{meta.page || '—'}</span>
              <span className="stat-pill__label">الصفحة</span>
            </div>
            <div className="stat-pill">
              <span className="stat-pill__value">{meta.totalPages || '—'}</span>
              <span className="stat-pill__label">صفحات</span>
            </div>
          </div>
        </section>

        {/* ── Skeleton ──────────────────────────────────────── */}
        {isLoading && <SkeletonGrid count={6} />}

        {/* ── Error ─────────────────────────────────────────── */}
        {error && !isLoading && (
          <div className="error-state" role="alert">
            <span className="error-state__icon" aria-hidden="true">⚠️</span>
            <p className="error-state__msg">{error}</p>
            <button className="btn btn--outline" onClick={retry}>
              إعادة المحاولة
            </button>
          </div>
        )}

        {/* ── Users Grid ────────────────────────────────────── */}
        {!isLoading && !error && (
          <ErrorBoundary>
            <>
              <div className="section-header">
                <h2 className="section-title">المستخدمون</h2>
              </div>

              <div className="users-grid" aria-label="قائمة المستخدمين" role="list">
                {users.map((user) => (
                  <div key={user.id} role="listitem">
                    <UserCard user={user} />
                  </div>
                ))}
              </div>

              <nav className="pagination" aria-label="التنقل بين الصفحات">
                <button
                  className="btn btn--outline btn--sm"
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage <= 1}
                  aria-label="الصفحة السابقة"
                >
                  ← السابق
                </button>
                <span className="pagination__info" aria-current="page">
                  {currentPage} / {meta.totalPages}
                </span>
                <button
                  className="btn btn--outline btn--sm"
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage >= meta.totalPages}
                  aria-label="الصفحة التالية"
                >
                  التالي →
                </button>
              </nav>
            </>
          </ErrorBoundary>
        )}
      </main>
    </div>
  )
})

DashboardPage.displayName = 'DashboardPage'

export default DashboardPage
