import { useMutation, type UseMutationOptions } from '@tanstack/react-query'
import * as service from './config'
import type { ApiInstance, ApiMethods, ApiParams } from './types'

export const useAppMutation = <K extends keyof typeof service, T extends ApiMethods<K>>(
  serviceKey: K,
  key: T,
  options?: Omit<
    UseMutationOptions<Awaited<ReturnType<ApiInstance<K>[T]>>, unknown, ApiParams<K, T>>,
    'mutationFn'
  >
) => {
  const mutation = useMutation({
    ...options,
    mutationKey: [serviceKey, key],
    mutationFn: async (
      params: ApiParams<K, T>
    ): Promise<Awaited<ReturnType<ApiInstance<K>[T]>>> => {
      try {
        const response = await (service[serviceKey] as any)[key](params as any)
        return response as any
      } catch (error: any) {
        console.error('Error making API request:', error)
        return Promise.reject(error) as any
      }
    }
  })

  return mutation
}
