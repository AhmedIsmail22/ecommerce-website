import { useQuery } from '@tanstack/react-query'
import api from '@/lib/api'
import type { Category } from '@/types'
import i18n from '@/lib/i18n'

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const lang = i18n.language?.startsWith('ar') ? 'ar' : 'en'
      const { data } = await api.get<{ data: Category[] }>('/categories', {
         headers: { 'Accept-Language': lang }
      })
      return data.data
    },
  })
}
