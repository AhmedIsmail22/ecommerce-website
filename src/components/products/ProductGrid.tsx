import type { Product } from '@/types'
import { useTranslation } from 'react-i18next'
import ProductCard from './ProductCard'
import Spinner from '@/components/ui/Spinner'

interface ProductGridProps {
  products: Product[]
  loading?: boolean
}

export default function ProductGrid({ products, loading }: ProductGridProps) {
  const { t } = useTranslation()

  if (loading) return <Spinner className="py-20" />

  if (products.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-text-muted">{t('products.noProducts')}</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
