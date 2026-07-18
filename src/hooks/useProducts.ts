import { useQuery } from '@tanstack/react-query'
import api from '@/lib/api'
import type { Product, PaginatedResponse, ProductFilters } from '@/types'

export function useProducts(filters: ProductFilters = {}) {
  return useQuery({
    queryKey: ['products', filters],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (filters.search) params.set('search', filters.search)
      if (filters.category_id) params.set('category_id', filters.category_id)
      if (filters.is_active !== undefined) params.set('is_active', String(filters.is_active))
      if (filters.per_page) params.set('per_page', String(filters.per_page))

      const { data } = await api.get<PaginatedResponse<Product>>(
        `/products?${params.toString()}`
      )
      return data
    },
  })
}
