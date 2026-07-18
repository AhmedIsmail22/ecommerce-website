import { useQuery } from '@tanstack/react-query'
import api from '@/lib/api'
import i18n from '@/lib/i18n'
import type { Banner } from '@/types'

export function useBanners() {
  return useQuery({
    queryKey: ['banners'],
    queryFn: async () => {
      const lang = i18n.language?.startsWith('ar') ? 'ar' : 'en'
      const { data } = await api.get<{ data: Banner[] }>('/banners', {
        headers: { 'Accept-Language': lang },
      })
      return data.data
    },
  })
}
