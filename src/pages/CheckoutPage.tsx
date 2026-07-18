import { useCartStore } from '@/stores/cartStore'
import { useAuthStore } from '@/stores/authStore'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useTranslation } from 'react-i18next'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'

export default function CheckoutPage() {
  const { t } = useTranslation()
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

  const checkoutSchema = z.object({
    email: z.string().email(t('auth.email')),
    firstName: z.string().min(1, t('auth.firstName')),
    lastName: z.string().min(1, t('auth.lastName')),
    address: z.string().min(1, t('checkout.address')),
    city: z.string().min(1, t('checkout.city')),
    state: z.string().min(1, t('checkout.state')),
    zipCode: z.string().min(1, t('checkout.zipCode')),
    cardNumber: z.string().min(16, t('checkout.cardNumber')),
    expiry: z.string().min(5, t('checkout.expiry')),
    cvc: z.string().min(3, t('checkout.cvc')),
  })

  type CheckoutFormData = z.infer<typeof checkoutSchema>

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
        <h1 className="text-2xl font-bold text-dark">{t('checkout.orderPlaced')}</h1>
        <p className="mt-2 text-text-muted">
          {t('checkout.orderPlacedMessage')}
        </p>
        <Link to="/products">
          <Button className="mt-6">{t('checkout.continueShopping')}</Button>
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
        <h2 className="text-xl font-semibold text-dark">{t('cart.empty')}</h2>
        <Link to="/products">
          <Button className="mt-4">{t('cart.continueShopping')}</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-2xl font-bold text-dark">{t('checkout.title')}</h1>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid gap-8 lg:grid-cols-[1fr_400px]"
      >
        <div className="space-y-8">
          {/* Contact */}
          <section>
            <h2 className="mb-4 text-lg font-semibold text-dark">{t('checkout.contact')}</h2>
            <Input
              label={t('auth.email')}
              type="email"
              error={errors.email?.message}
              {...register('email')}
            />
          </section>

          {/* Shipping */}
          <section>
            <h2 className="mb-4 text-lg font-semibold text-dark">
              {t('checkout.shippingAddress')}
            </h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label={t('auth.firstName')}
                  error={errors.firstName?.message}
                  {...register('firstName')}
                />
                <Input
                  label={t('auth.lastName')}
                  error={errors.lastName?.message}
                  {...register('lastName')}
                />
              </div>
              <Input
                label={t('checkout.address')}
                error={errors.address?.message}
                {...register('address')}
              />
              <div className="grid grid-cols-3 gap-3">
                <Input
                  label={t('checkout.city')}
                  error={errors.city?.message}
                  {...register('city')}
                />
                <Input
                  label={t('checkout.state')}
                  error={errors.state?.message}
                  {...register('state')}
                />
                <Input
                  label={t('checkout.zipCode')}
                  error={errors.zipCode?.message}
                  {...register('zipCode')}
                />
              </div>
            </div>
          </section>

          {/* Payment */}
          <section>
            <h2 className="mb-4 text-lg font-semibold text-dark">{t('checkout.payment')}</h2>
            <div className="space-y-4">
              <Input
                label={t('checkout.cardNumber')}
                placeholder={t('checkout.cardNumberPlaceholder')}
                error={errors.cardNumber?.message}
                {...register('cardNumber')}
              />
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label={t('checkout.expiry')}
                  placeholder={t('checkout.expiryPlaceholder')}
                  error={errors.expiry?.message}
                  {...register('expiry')}
                />
                <Input
                  label={t('checkout.cvc')}
                  placeholder={t('checkout.cvcPlaceholder')}
                  error={errors.cvc?.message}
                  {...register('cvc')}
                />
              </div>
            </div>
          </section>

          <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
            {t('checkout.placeOrder', { total: (total + shipping + tax).toFixed(2) })}
          </Button>
        </div>

        {/* Order Summary */}
        <div className="h-fit rounded-xl border border-border bg-white p-6">
          <h2 className="mb-4 text-lg font-semibold text-dark">
            {t('checkout.orderSummary')}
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
                  <p className="text-xs text-text-muted">{t('checkout.qty', { count: item.quantity })}</p>
                </div>
                <span className="text-sm font-medium text-dark">
                  ${(item.product.base_price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
          <hr className="my-4 border-border" />
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-text-muted">
              <span>{t('checkout.subtotal')}</span>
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
        </div>
      </form>
    </div>
  )
}
