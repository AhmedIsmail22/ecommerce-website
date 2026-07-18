import type { ProductFilters as Filters } from '@/types'
import { useTranslation } from 'react-i18next'
import { useState } from 'react'

interface ProductFiltersProps {
  filters: Filters
  onFilterChange: (filters: Filters) => void
}

export default function ProductFilters({
  filters,
  onFilterChange,
}: ProductFiltersProps) {
  const { t } = useTranslation()
  const [search, setSearch] = useState(filters.search || '')

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onFilterChange({ ...filters, search: search || undefined })
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleSearchSubmit} className="flex gap-2">
        <input
          type="text"
          placeholder={t('products.searchPlaceholder')}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-text placeholder-text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
        <button
          type="submit"
          className="rounded-lg bg-dark px-4 py-2.5 text-sm font-medium text-white hover:bg-dark/80"
        >
          {t('common.search')}
        </button>
      </form>
    </div>
  )
}
