import type { LoginCredentials, LoginResponse } from '@/types'
import axiosInstance from './axiosInstance'

export const loginUser = async (credentials: LoginCredentials): Promise<LoginResponse> => {
  const response = await axiosInstance.post<LoginResponse>('/login', credentials)
  return response.data
}
