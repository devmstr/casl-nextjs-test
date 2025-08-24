import axios, { AxiosRequestConfig } from 'axios'

// Create a shared Axios instance
const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  withCredentials: true // useful if you rely on cookies (NextAuth, etc.)
})

// Small wrapper for convenience
export async function call<T>(
  url: string,
  options?: AxiosRequestConfig
): Promise<T> {
  try {
    const res = await apiClient.request<T>({
      url,
      ...options
    })
    return res.data
  } catch (err: any) {
    // Axios errors contain extra details
    const message =
      err.response?.data?.message ||
      err.response?.data ||
      err.message ||
      'Unknown API error'
    throw new Error(message)
  }
}

export { apiClient }
