import { useCartStore } from '@/stores/cartStore'
import { useAuthStore } from '@/stores/authStore'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'

const checkoutSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  firstName: z.string().min(1, 'Required'),
  lastName: z.string().min(1, 'Required'),
  address: z.string().min(1, 'Required'),
  city: z.string().min(1, 'Required'),
  state: z.string().min(1, 'Required'),
  zipCode: z.string().min(1, 'Required'),
  cardNumber: z.string().min(16, 'Please enter a valid card number'),
  expiry: z.string().min(5, 'Please enter a valid expiry date'),
  cvc: z.string().min(3, 'Please enter a valid CVC'),
})

type CheckoutFormData = z.infer<typeof checkoutSchema>

export default function CheckoutPage() {
  const items = useCartStore((s) => s.items)
  const getTotal = useCartStore((s) => s.getTotal)
  const clearCart = useCartStore((s) => s.clearCart)
  const user = useAuthStore((s) => s.user)
  const token = useAuthStore((s) => s.token)
  const isAuthenticated = !!token
  const [orderPlaced, setOrderPlaced] = useState(false)

  const total = getTotal()
  const shipping = total > 100 ? 0 : 9.99
  const tax = total * 0.08

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      email: user?.email || '',
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
    },
  })

  const onSubmit = async (_data: CheckoutFormData) => {
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500))
    clearCart()
    setOrderPlaced(true)
  }

  if (orderPlaced) {
    return (
      <div className="mx-auto max-w-md px-4 py-32 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-dark">Order Placed!</h1>
        <p className="mt-2 text-text-muted">
          Thank you for your purchase. We&apos;ll send you a confirmation email shortly.
        </p>
        <Link to="/products">
          <Button className="mt-6">Continue Shopping</Button>
        </Link>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-md px-4 py-32 text-center">
        <h2 className="text-xl font-semibold text-dark">Your cart is empty</h2>
        <Link to="/products">
          <Button className="mt-4">Start Shopping</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-2xl font-bold text-dark">Checkout</h1>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid gap-8 lg:grid-cols-[1fr_400px]"
      >
        <div className="space-y-8">
          {/* Contact */}
          <section>
            <h2 className="mb-4 text-lg font-semibold text-dark">Contact</h2>
            <Input
              label="Email"
              type="email"
              error={errors.email?.message}
              {...register('email')}
            />
          </section>

          {/* Shipping */}
          <section>
            <h2 className="mb-4 text-lg font-semibold text-dark">
              Shipping Address
            </h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="First Name"
                  error={errors.firstName?.message}
                  {...register('firstName')}
                />
                <Input
                  label="Last Name"
                  error={errors.lastName?.message}
                  {...register('lastName')}
                />
              </div>
              <Input
                label="Address"
                error={errors.address?.message}
                {...register('address')}
              />
              <div className="grid grid-cols-3 gap-3">
                <Input
                  label="City"
                  error={errors.city?.message}
                  {...register('city')}
                />
                <Input
                  label="State"
                  error={errors.state?.message}
                  {...register('state')}
                />
                <Input
                  label="Zip Code"
                  error={errors.zipCode?.message}
                  {...register('zipCode')}
                />
              </div>
            </div>
          </section>

          {/* Payment */}
          <section>
            <h2 className="mb-4 text-lg font-semibold text-dark">Payment</h2>
            <div className="space-y-4">
              <Input
                label="Card Number"
                placeholder="1234 5678 9012 3456"
                error={errors.cardNumber?.message}
                {...register('cardNumber')}
              />
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Expiry"
                  placeholder="MM/YY"
                  error={errors.expiry?.message}
                  {...register('expiry')}
                />
                <Input
                  label="CVC"
                  placeholder="123"
                  error={errors.cvc?.message}
                  {...register('cvc')}
                />
              </div>
            </div>
          </section>

          <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
            Place Order - ${(total + shipping + tax).toFixed(2)}
          </Button>
        </div>

        {/* Order Summary */}
        <div className="h-fit rounded-xl border border-border bg-white p-6">
          <h2 className="mb-4 text-lg font-semibold text-dark">
            Order Summary
          </h2>
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.product.id} className="flex gap-3">
                <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-light">
                  <img
                    src={item.product.images[0] || '/placeholder.jpg'}
                    alt={item.product.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-text line-clamp-1">
                    {item.product.name}
                  </p>
                  <p className="text-xs text-text-muted">Qty: {item.quantity}</p>
                </div>
                <span className="text-sm font-medium text-dark">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
          <hr className="my-4 border-border" />
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-text-muted">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-text-muted">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between text-text-muted">
              <span>Tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <hr className="border-border" />
            <div className="flex justify-between font-semibold text-dark">
              <span>Total</span>
              <span>${(total + shipping + tax).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
