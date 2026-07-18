import { useQuery } from '@tanstack/react-query'
import api from '@/lib/api'
import type { Product } from '@/types'

export function useProduct(idOrSlug: string) {
  return useQuery({
    queryKey: ['product', idOrSlug],
    queryFn: async () => {
      const { data } = await api.get<Product>(`/products/${idOrSlug}`)
      return data.data
    },
    enabled: !!idOrSlug,
  })
}
