import { useQuery } from '@tanstack/react-query'
import api from '@/lib/api'
import type { Product, PaginatedResponse, ProductFilters } from '@/types'

export function useProducts(filters: ProductFilters = {}) {
  return useQuery({
    queryKey: ['products', filters],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (filters.search) params.set('search', filters.search)
      if (filters.category) params.set('category', filters.category)
      if (filters.minPrice) params.set('minPrice', String(filters.minPrice))
      if (filters.maxPrice) params.set('maxPrice', String(filters.maxPrice))
      if (filters.sort) params.set('sort', filters.sort)
      if (filters.page) params.set('page', String(filters.page))
      if (filters.pageSize) params.set('pageSize', String(filters.pageSize))

      const { data } = await api.get<PaginatedResponse<Product>>(
        `/products?${params.toString()}`
      )
      return data
    },
  })
}
