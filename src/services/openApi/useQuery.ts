import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import * as service from './config'
import type { ApiInstance, ApiMethods, ApiParams } from './types'

export const useAppQuery = <K extends keyof typeof service, T extends ApiMethods<K>>(
  serviceKey: K,
  key: T,
  params?: ApiParams<K, T>,
  options?: Omit<
    UseQueryOptions<Awaited<ReturnType<ApiInstance<K>[T]>>>,
    'queryFn' | 'queryKey'
  > & {
    queryKey?: string[] | string
    onSuccess?: (data: Awaited<ReturnType<ApiInstance<K>[T]>>) => void
    onError?: (error: unknown) => void
  }
) => {
  const data = useQuery({
    ...options,
    queryKey: [serviceKey, key, params, options?.queryKey],
    queryFn: async (): Promise<Awaited<ReturnType<ApiInstance<K>[T]>>> => {
      try {
        const response = await (service[serviceKey] as any)[key](params as any)
        options?.onSuccess?.(response as any)
        return response as any
      } catch (error: any) {
        options?.onError?.(error)
        console.error('Error making API request:', error)
        return Promise.reject(error) as any
      }
    }
  })

  return data
}
