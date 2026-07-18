import { useQuery } from '@tanstack/react-query'
import api from '@/lib/api'
import type { Product } from '@/types'

export function useProduct(id: string) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: async () => {
      const { data } = await api.get<{ data: Product }>(`/products/${id}`)
      return data.data
    },
    enabled: !!id,
  })
}
