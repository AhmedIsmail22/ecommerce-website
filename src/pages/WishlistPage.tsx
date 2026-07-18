import { useWishlistStore } from '@/stores/wishlistStore'
import { useTranslation } from 'react-i18next'
import ProductCard from '@/components/products/ProductCard'
import Button from '@/components/ui/Button'
import { Link } from 'react-router-dom'

export default function WishlistPage() {
  const { t } = useTranslation()
  const items = useWishlistStore((s) => s.items)

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-32 text-center sm:px-6 lg:px-8">
        <svg className="mx-auto h-16 w-16 text-border" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
        <h2 className="mt-4 text-xl font-semibold text-dark">
          {t('wishlist.empty')}
        </h2>
        <p className="mt-2 text-text-muted">
          {t('wishlist.emptySubtitle')}
        </p>
        <Link to="/products">
          <Button className="mt-6">{t('wishlist.discoverProducts')}</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-2xl font-bold text-dark">
        {t('wishlist.title')} ({items.length})
      </h1>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
