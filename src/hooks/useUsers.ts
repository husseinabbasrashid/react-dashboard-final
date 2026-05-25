import { useCallback } from 'react'
import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { useState } from 'react'
import { fetchUsers } from '@/api/usersApi'
import type { UsersMeta } from '@/types'

const INITIAL_META: UsersMeta = { page: 1, total: 0, totalPages: 1 }

export const useUsers = () => {
  const [currentPage, setCurrentPage] = useState(1)

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['users', currentPage],
    queryFn:  () => fetchUsers(currentPage),
    placeholderData: keepPreviousData,
    staleTime: 30_000,
    retry: 2,
  })

  const users = data?.data ?? []
  const meta: UsersMeta = data
    ? { page: data.page, total: data.total, totalPages: data.total_pages }
    : INITIAL_META

  const goToPage = useCallback(
    (page: number) => {
      if (page < 1 || page > meta.totalPages || isLoading) return
      setCurrentPage(page)
    },
    [meta.totalPages, isLoading]
  )

  const retry = useCallback(() => refetch(), [refetch])

  const error = isError ? 'تعذّر تحميل بيانات المستخدمين. تحقق من اتصالك بالإنترنت وأعد المحاولة.' : ''

  return { users, meta, currentPage, isLoading, error, goToPage, retry }
}
