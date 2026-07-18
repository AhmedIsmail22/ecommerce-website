import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useProducts } from '@/hooks/useProducts'
import { useCategories } from '@/hooks/useCategories'
import ProductGrid from '@/components/products/ProductGrid'
import ProductFilters from '@/components/products/ProductFilters'
import type { ProductFilters as Filters } from '@/types'

function readFilters(searchParams: URLSearchParams): Filters {
  return {
    search: searchParams.get('search') || undefined,
    category_id: searchParams.get('category_id') || undefined,
  }
}

export default function ProductsPage() {
  const { t } = useTranslation()
  const [searchParams, setSearchParams] = useSearchParams()
  const [filters, setFilters] = useState<Filters>(() => readFilters(searchParams))

  useEffect(() => {
    setFilters(readFilters(searchParams))
  }, [searchParams])

  const { data, isLoading } = useProducts(filters)
  const { data: categories } = useCategories()

  const handleFilterChange = (newFilters: Filters) => {
    setFilters(newFilters)
    const params = new URLSearchParams()
    if (newFilters.search) params.set('search', newFilters.search)
    if (newFilters.category_id) params.set('category_id', newFilters.category_id)
    setSearchParams(params)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-dark">
          {filters.category_id
            ? categories?.find((c) => c.id === filters.category_id)?.name ||
              t('products.allProducts')
            : t('products.allProducts')}
        </h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        {/* Sidebar Categories */}
        <aside className="hidden lg:block">
          <h3 className="mb-3 text-sm font-semibold text-dark">{t('products.categories')}</h3>
          <ul className="space-y-1">
            <li>
              <button
                onClick={() => handleFilterChange({ ...filters, category_id: undefined })}
                className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  !filters.category_id
                    ? 'bg-primary/10 font-medium text-primary'
                    : 'text-text-muted hover:bg-light hover:text-text'
                }`}
              >
                {t('products.all')}
              </button>
            </li>
            {categories?.map((cat) => (
              <li key={cat.id}>
                <button
                  onClick={() => handleFilterChange({ ...filters, category_id: cat.id })}
                  className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                    filters.category_id === cat.id
                      ? 'bg-primary/10 font-medium text-primary'
                      : 'text-text-muted hover:bg-light hover:text-text'
                  }`}
                >
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <div>
          <ProductFilters filters={filters} onFilterChange={handleFilterChange} />
          <div className="mt-6">
            <ProductGrid products={data?.data || []} loading={isLoading} />
          </div>
        </div>
      </div>
    </div>
  )
}
