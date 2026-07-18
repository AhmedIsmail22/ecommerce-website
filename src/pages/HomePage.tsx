import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useProducts } from '@/hooks/useProducts'
import { useCategories } from '@/hooks/useCategories'
import ProductGrid from '@/components/products/ProductGrid'
import Button from '@/components/ui/Button'

export default function HomePage() {
  const filters = useMemo(() => ({ sort: 'newest' as const, pageSize: 8 }), [])
  const { data: productsData, isLoading } = useProducts(filters)
  const { data: categories } = useCategories()

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-dark text-white">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Discover Your
              <span className="block text-primary">Perfect Style</span>
            </h1>
            <p className="mt-6 text-lg text-white/70">
              Curated collections of premium products designed for the modern
              lifestyle. Quality meets elegance.
            </p>
            <div className="mt-8 flex gap-4">
              <Link to="/products">
                <Button size="lg">Shop Now</Button>
              </Link>
              <Link to="/products?sort=newest">
                <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10">
                  New Arrivals
                </Button>
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute -right-20 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl" />
      </section>

      {/* Categories */}
      {categories && categories.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-dark">Shop by Category</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/products?category=${cat.slug}`}
                className="group overflow-hidden rounded-xl border border-border bg-white transition-shadow hover:shadow-md"
              >
                <div className="aspect-[4/3] bg-light">
                  {cat.image && (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-text">{cat.name}</h3>
                  <p className="text-xs text-text-muted">
                    {cat.productCount} products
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
          <h2 className="text-2xl font-bold text-dark">New Arrivals</h2>
          <Link
            to="/products"
            className="text-sm font-medium text-primary hover:text-vibrant"
          >
            View All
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
            Free Shipping on Orders Over $100
          </h2>
          <p className="mt-2 text-dark/70">
            Plus easy returns and 24/7 customer support
          </p>
        </div>
      </section>
    </div>
  )
}
