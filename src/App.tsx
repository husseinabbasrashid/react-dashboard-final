import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'sonner'
import { AuthProvider } from '@/context/AuthContext'
import ProtectedRoute from '@/components/ui/ProtectedRoute'
import PublicRoute    from '@/components/ui/PublicRoute'
import ErrorBoundary  from '@/components/ui/ErrorBoundary'
import Spinner        from '@/components/ui/Spinner'
import '@/styles/global.css'

// ── Lazy-loaded pages ──────────────────────────────────────────
const LoginPage     = lazy(() => import('@/pages/Login/LoginPage'))
const DashboardPage = lazy(() => import('@/pages/Dashboard/DashboardPage'))

// ── React Query client ─────────────────────────────────────────
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 30_000,
    },
  },
})

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <Suspense fallback={<Spinner label="جاري تحميل الصفحة..." />}>
            <Routes>
              <Route
                path="/login"
                element={
                  <PublicRoute>
                    <LoginPage />
                  </PublicRoute>
                }
              />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </Suspense>

          {/* Toast notifications */}
          <Toaster
            position="top-center"
            richColors
            duration={3000}
            toastOptions={{
              style: { fontFamily: 'Cairo, sans-serif', direction: 'rtl' },
            }}
          />
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </ErrorBoundary>
)

export default App
