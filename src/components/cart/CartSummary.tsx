import { useCartStore } from '@/stores/cartStore'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import Button from '@/components/ui/Button'

export default function CartSummary() {
  const { t } = useTranslation()
  const items = useCartStore((s) => s.items)
  const getTotal = useCartStore((s) => s.getTotal)
  const getItemCount = useCartStore((s) => s.getItemCount)
  const clearCart = useCartStore((s) => s.clearCart)
  const total = getTotal()
  const itemCount = getItemCount()
  const shipping = total > 100 ? 0 : 9.99
  const tax = total * 0.08

  if (items.length === 0) return null

  return (
    <div className="rounded-xl border border-border bg-white p-6">
      <h2 className="mb-4 text-lg font-semibold text-dark">{t('checkout.orderSummary')}</h2>
      <div className="space-y-3 text-sm">
        <div className="flex justify-between text-text-muted">
          <span>{t('checkout.subtotal')} ({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-text-muted">
          <span>{t('checkout.shipping')}</span>
          <span>{shipping === 0 ? t('checkout.free') : `$${shipping.toFixed(2)}`}</span>
        </div>
        <div className="flex justify-between text-text-muted">
          <span>{t('checkout.tax')}</span>
          <span>${tax.toFixed(2)}</span>
        </div>
        <hr className="border-border" />
        <div className="flex justify-between font-semibold text-dark">
          <span>{t('checkout.total')}</span>
          <span>${(total + shipping + tax).toFixed(2)}</span>
        </div>
      </div>
      <div className="mt-6 space-y-3">
        <Link to="/checkout">
          <Button className="w-full">{t('cart.checkout')}</Button>
        </Link>
        <Button variant="ghost" className="w-full" onClick={clearCart}>
          {t('cart.clearCart')}
        </Button>
      </div>
      {total < 100 && (
        <p className="mt-4 text-center text-xs text-text-muted">
          {t('cart.freeShippingPrompt', { amount: (100 - total).toFixed(2) })}
        </p>
      )}
    </div>
  )
}
