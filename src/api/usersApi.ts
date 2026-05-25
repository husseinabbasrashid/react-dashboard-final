import type { UsersResponse } from '@/types'
import axiosInstance from './axiosInstance'

export const fetchUsers = async (page = 1): Promise<UsersResponse> => {
  const response = await axiosInstance.get<UsersResponse>('/users', { params: { page } })
  return response.data
}
