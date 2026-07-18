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
    category: searchParams.get('category') || undefined,
    sort: (searchParams.get('sort') as Filters['sort']) || undefined,
    minPrice: searchParams.get('minPrice')
      ? Number(searchParams.get('minPrice'))
      : undefined,
    maxPrice: searchParams.get('maxPrice')
      ? Number(searchParams.get('maxPrice'))
      : undefined,
    page: searchParams.get('page') ? Number(searchParams.get('page')) : 1,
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
    if (newFilters.category) params.set('category', newFilters.category)
    if (newFilters.sort) params.set('sort', newFilters.sort)
    if (newFilters.minPrice) params.set('minPrice', String(newFilters.minPrice))
    if (newFilters.maxPrice) params.set('maxPrice', String(newFilters.maxPrice))
    if (newFilters.page && newFilters.page > 1) params.set('page', String(newFilters.page))
    setSearchParams(params)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-dark">
          {filters.category
            ? categories?.find((c) => c.slug === filters.category)?.name ||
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
                onClick={() => handleFilterChange({ ...filters, category: undefined, page: 1 })}
                className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  !filters.category
                    ? 'bg-primary/10 font-medium text-primary'
                    : 'text-text-muted hover:bg-light hover:text-text'
                }`}
              >
                {t('products.all')}
              </button>
            </li>
            {/* {categories?.map((cat) => (
              <li key={cat.id}>
                <button
                  onClick={() => handleFilterChange({ ...filters, category: cat.slug, page: 1 })}
                  className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                    filters.category === cat.slug
                      ? 'bg-primary/10 font-medium text-primary'
                      : 'text-text-muted hover:bg-light hover:text-text'
                  }`}
                >
                  {cat.name}
                </button>
              </li>
            ))} */}
          </ul>
        </aside>

        <div>
          <ProductFilters filters={filters} onFilterChange={handleFilterChange} />
          <div className="mt-6">
            <ProductGrid products={data?.data || []} loading={isLoading} />
          </div>
          {data && data.totalPages > 1 && (
            <div className="mt-8 flex justify-center gap-2">
              {Array.from({ length: data.totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    onClick={() => handleFilterChange({ ...filters, page })}
                    className={`rounded-lg px-3 py-2 text-sm ${
                      filters.page === page
                        ? 'bg-dark text-white'
                        : 'border border-border text-text-muted hover:bg-light'
                    }`}
                  >
                    {page}
                  </button>
                )
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
