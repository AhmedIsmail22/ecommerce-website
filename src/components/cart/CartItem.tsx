import { useCartStore } from '@/stores/cartStore'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export default function CartItem({
  productId,
}: {
  productId: string
}) {
  const { t } = useTranslation()
  const item = useCartStore((s) => s.items.find((i) => i.product.id === productId))
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const removeItem = useCartStore((s) => s.removeItem)

  if (!item) return null
  const { product, quantity } = item

  return (
    <div className="flex gap-4 rounded-xl border border-border bg-white p-4">
      <Link
        to={`/products/${product.id}`}
        className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-light"
      >
        <img
          src={product.images[0] || '/placeholder.jpg'}
          alt={product.name}
          className="h-full w-full object-cover"
        />
      </Link>
      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between">
          <div>
            <Link
              to={`/products/${product.id}`}
              className="text-sm font-medium text-text hover:text-primary"
            >
              {product.name}
            </Link>
            <p className="text-xs text-text-muted">{product.category?.name}</p>
          </div>
          <button
            onClick={() => removeItem(productId)}
            className="text-text-muted hover:text-red-500"
            aria-label={t('cart.removeItem')}
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center rounded-lg border border-border">
            <button
              onClick={() => updateQuantity(productId, quantity - 1)}
              className="px-3 py-1 text-text-muted hover:text-text"
            >
              -
            </button>
            <span className="min-w-[2rem] text-center text-sm font-medium">
              {quantity}
            </span>
            <button
              onClick={() => updateQuantity(productId, quantity + 1)}
              disabled={quantity >= product.stock}
              className="px-3 py-1 text-text-muted hover:text-text disabled:cursor-not-allowed disabled:opacity-50"
            >
              +
            </button>
          </div>
          <span className="text-sm font-semibold text-dark">
            ${(product.base_price * quantity).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  )
}
