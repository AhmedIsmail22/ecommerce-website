import { useParams } from 'react-router-dom'
import { useProduct } from '@/hooks/useProduct'
import { useCartStore } from '@/stores/cartStore'
import { useWishlistStore } from '@/stores/wishlistStore'
import { useTranslation } from 'react-i18next'
import Button from '@/components/ui/Button'
import Spinner from '@/components/ui/Spinner'
import Badge from '@/components/ui/Badge'
import { useState } from 'react'

export default function ProductDetailPage() {
  const { t } = useTranslation()
  const { id } = useParams<{ id: string }>()
  const { data: product, isLoading, error } = useProduct(id || '')
  const addItem = useCartStore((s) => s.addItem)
  const toggleItem = useWishlistStore((s) => s.toggleItem)
  const isInWishlist = useWishlistStore((s) => s.isInWishlist)
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)

  if (isLoading) return <Spinner className="py-32" />
  if (error || !product) {
    return (
      <div className="py-32 text-center">
        <p className="text-text-muted">{t('product.notFound')}</p>
      </div>
    )
  }

  const wishlisted = isInWishlist(product.id)
  const hasDiscount =
    product.compareAtPrice && product.compareAtPrice > product.base_price
  const discountPercent = hasDiscount
    ? Math.round(
        ((product.compareAtPrice! - product.base_price) / product.compareAtPrice!) *
          100
      )
    : 0

  const productImages = product.images || []

  console.log('Product Images:', product) // Debugging line to check the images array

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Images */}
        <div>
          <div className="aspect-square overflow-hidden rounded-xl border border-border bg-light">
            <img
              src={productImages[selectedImage] || '/placeholder.jpg'}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>
          
          {/* تأمين شرط الطول الـ length لتفادي أي خطأ */}
          {productImages.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-2">
              {productImages.map((img: string, i: number) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`overflow-hidden rounded-lg border-2 ${
                    selectedImage === i
                      ? 'border-primary'
                      : 'border-border'
                  }`}
                >
                  <img src={img} alt="" className="aspect-square object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <Badge variant="primary">{product.category?.name}</Badge>
          <h1 className="mt-3 text-2xl font-bold text-dark lg:text-3xl">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.round(product.rating || 0) // تأمين في حال عدم وجود تقييم
                      ? 'text-primary'
                      : 'text-border'
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className="ml-1 text-sm text-text-muted">
                {t('product.reviews', { count: product.reviewCount || 0 })}
              </span>
            </div>
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-dark">
              ج.م{product?.base_price ?? "0.00"}
            </span>
            {hasDiscount && (
              <>
                <span className="text-lg text-text-muted line-through">
                  ج.م{product?.compareAtPrice ?? "0.00"}
                </span>
                <Badge variant="danger">-{discountPercent}%</Badge>
              </>
            )}
          </div>

          <p className="mt-6 leading-relaxed text-text-muted">
            {product.description}
          </p>

          <div className="mt-6">
            {(product.stock || 0) > 0 ? (
              <Badge variant="success">{t('product.inStock', { count: product.stock })}</Badge>
            ) : (
              <Badge variant="danger">{t('product.outOfStock')}</Badge>
            )}
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center rounded-lg border border-border">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-2.5 text-text-muted hover:text-text"
              >
                -
              </button>
              <span className="min-w-[3rem] text-center text-sm font-medium">
                {quantity}
              </span>
              <button
                onClick={() =>
                  setQuantity(Math.min(product.stock || 1, quantity + 1))
                }
                className="px-3 py-2.5 text-text-muted hover:text-text"
              >
                +
              </button>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <Button
              size="lg"
              className="flex-1"
              disabled={!product.stock || product.stock === 0}
              onClick={() => addItem(product, quantity)}
            >
              {t('product.addToCart')}
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => toggleItem(product)}
              className={wishlisted ? 'border-red-200 bg-red-50 text-red-500' : ''}
            >
              <svg
                className="h-5 w-5"
                fill={wishlisted ? 'currentColor' : 'none'}
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
            </Button>
          </div>

          {product.tags?.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {product.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="rounded-full bg-light px-3 py-1 text-xs text-text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}