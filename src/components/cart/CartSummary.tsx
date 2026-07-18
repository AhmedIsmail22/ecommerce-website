import { useCartStore } from '@/stores/cartStore'
import { Link } from 'react-router-dom'
import Button from '@/components/ui/Button'

export default function CartSummary() {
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
      <h2 className="mb-4 text-lg font-semibold text-dark">Order Summary</h2>
      <div className="space-y-3 text-sm">
        <div className="flex justify-between text-text-muted">
          <span>Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-text-muted">
          <span>Shipping</span>
          <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
        </div>
        <div className="flex justify-between text-text-muted">
          <span>Est. Tax</span>
          <span>${tax.toFixed(2)}</span>
        </div>
        <hr className="border-border" />
        <div className="flex justify-between font-semibold text-dark">
          <span>Total</span>
          <span>${(total + shipping + tax).toFixed(2)}</span>
        </div>
      </div>
      <div className="mt-6 space-y-3">
        <Link to="/checkout">
          <Button className="w-full">Proceed to Checkout</Button>
        </Link>
        <Button variant="ghost" className="w-full" onClick={clearCart}>
          Clear Cart
        </Button>
      </div>
      {total < 100 && (
        <p className="mt-4 text-center text-xs text-text-muted">
          Add ${(100 - total).toFixed(2)} more for free shipping!
        </p>
      )}
    </div>
  )
}
