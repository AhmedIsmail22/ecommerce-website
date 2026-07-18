import { Link } from 'react-router-dom'
import { useCartStore } from '@/stores/cartStore'
import { useWishlistStore } from '@/stores/wishlistStore'
import { useTranslation } from 'react-i18next'
import type { Product } from '@/types'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { t } = useTranslation()
  const addItem = useCartStore((s) => s.addItem)
  const toggleItem = useWishlistStore((s) => s.toggleItem)
  const isInWishlist = useWishlistStore((s) => s.isInWishlist)
  const wishlisted = isInWishlist(product.id)

  return (
    <div className="group rounded-xl border border-border bg-white shadow-sm transition-shadow hover:shadow-md">
      <Link to={`/products/${product.id}`} className="block overflow-hidden">
        <div className="aspect-square overflow-hidden bg-light">
          <img
            src={product.images[0] || '/placeholder.jpg'}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </Link>
      <div className="p-4">
        <Link to={`/products/${product.slug}`}>
          <h3 className="text-sm font-medium text-text line-clamp-1 hover:text-primary">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 text-xs text-text-muted">{product.category?.name}</p>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-sm font-semibold text-dark">
            ${product?.price?.toFixed(2)}
          </span>
          {product.compareAtPrice && (
            <span className="text-xs text-text-muted line-through">
              ${product.compareAtPrice.toFixed(2)}
            </span>
          )}
        </div>
        <div className="mt-3 flex items-center gap-2">
          <button
            onClick={() => addItem(product)}
            className="flex-1 rounded-lg bg-dark px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-dark/80"
          >
            {t('product.addToCart')}
          </button>
          <button
            onClick={() => toggleItem(product)}
            className={`rounded-lg border px-3 py-2 transition-colors ${
              wishlisted
                ? 'border-red-200 bg-red-50 text-red-500'
                : 'border-border bg-white text-text-muted hover:bg-light'
            }`}
            aria-label={t('nav.wishlist')}
          >
            <svg className="h-4 w-4" fill={wishlisted ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
