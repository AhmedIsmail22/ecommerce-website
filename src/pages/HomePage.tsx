import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useProducts } from '@/hooks/useProducts'
import { useCategories } from '@/hooks/useCategories'
import ProductGrid from '@/components/products/ProductGrid'
import BannerSlider from '@/components/home/BannerSlider'

export default function HomePage() {
  const { t } = useTranslation()
  const filters = useMemo(() => ({ per_page: 8 }), [])
  const { data: productsData, isLoading } = useProducts(filters)
  const { data: categories } = useCategories()

  return (
    <div>
      {/* Banner Slider */}
      <BannerSlider />

      {/* Categories */}
      {categories && categories.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-dark">{t('home.shopByCategory')}</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/products?category_id=${cat.id}`}
                className="group overflow-hidden rounded-xl border border-border bg-white transition-shadow hover:shadow-md"
              >
                <div className="aspect-[4/3] bg-light">
                  {cat.image_url && (
                    <img
                      src={cat.image_url}
                      alt={cat.name}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-text">{cat.name}</h3>
                  <p className="text-xs text-text-muted">
                    {t('home.productsCount', { count: cat.productCount })}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-dark">{t('home.newArrivals')}</h2>
          <Link
            to="/products"
            className="text-sm font-medium text-primary hover:text-vibrant"
          >
            {t('products.all')} {t('products.allProducts')}
          </Link>
        </div>
        <div className="mt-8">
          <ProductGrid products={productsData?.data || []} loading={isLoading} />
        </div>
      </section>

      {/* Banner */}
      <section className="bg-primary">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-dark sm:text-3xl">
            {t('home.freeShipping')}
          </h2>
          <p className="mt-2 text-dark/70">
            {t('home.freeShippingSub')}
          </p>
        </div>
      </section>
    </div>
  )
}
