import type { ProductFilters as Filters } from '@/types'
import { useState } from 'react'

interface ProductFiltersProps {
  filters: Filters
  onFilterChange: (filters: Filters) => void
}

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
] as const

export default function ProductFilters({
  filters,
  onFilterChange,
}: ProductFiltersProps) {
  const [search, setSearch] = useState(filters.search || '')

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onFilterChange({ ...filters, search: search || undefined, page: 1 })
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleSearchSubmit} className="flex gap-2">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-text placeholder-text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
        <button
          type="submit"
          className="rounded-lg bg-dark px-4 py-2.5 text-sm font-medium text-white hover:bg-dark/80"
        >
          Search
        </button>
      </form>

      <div className="flex flex-wrap items-center gap-3">
        <select
          value={filters.sort || ''}
          onChange={(e) =>
            onFilterChange({
              ...filters,
              sort: (e.target.value as Filters['sort']) || undefined,
              page: 1,
            })
          }
          className="rounded-lg border border-border bg-white px-3 py-2 text-sm text-text focus:border-primary focus:outline-none"
        >
          <option value="">Sort by</option>
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Min price"
          value={filters.minPrice || ''}
          onChange={(e) =>
            onFilterChange({
              ...filters,
              minPrice: e.target.value ? Number(e.target.value) : undefined,
              page: 1,
            })
          }
          className="w-28 rounded-lg border border-border bg-white px-3 py-2 text-sm text-text focus:border-primary focus:outline-none"
        />
        <span className="text-text-muted">-</span>
        <input
          type="number"
          placeholder="Max price"
          value={filters.maxPrice || ''}
          onChange={(e) =>
            onFilterChange({
              ...filters,
              maxPrice: e.target.value ? Number(e.target.value) : undefined,
              page: 1,
            })
          }
          className="w-28 rounded-lg border border-border bg-white px-3 py-2 text-sm text-text focus:border-primary focus:outline-none"
        />
      </div>
    </div>
  )
}
