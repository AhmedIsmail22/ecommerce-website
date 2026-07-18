import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'
import { useTranslation } from 'react-i18next'
import api from '@/lib/api'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import type { User } from '@/types'

export default function RegisterPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const login = useAuthStore((s) => s.login)

  const registerSchema = z
    .object({
      firstName: z.string().min(1, t('auth.firstName')),
      lastName: z.string().min(1, t('auth.lastName')),
      email: z.string().email(t('auth.email')),
      password: z.string().min(6, t('auth.password')),
      confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t('auth.confirmPassword'),
      path: ['confirmPassword'],
    })

  type RegisterFormData = z.infer<typeof registerSchema>

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  })

  const onSubmit = async (data: RegisterFormData) => {
    try {
      const { confirmPassword: _, ...payload } = data
      const response = await api.post('/register', payload)
      const result = response.data
      login(result.user as User, result.token)
      navigate('/')
    } catch (err: any) {
      const message = err.response?.data?.message || t('common.error')
      setError('root', { message })
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-20">
      <div className="rounded-xl border border-border bg-white p-8 shadow-sm">
        <h1 className="text-center text-2xl font-bold text-dark">
          {t('auth.registerTitle')}
        </h1>
        <p className="mt-2 text-center text-sm text-text-muted">
          {t('auth.registerSubtitle')}
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
          {errors.root && (
            <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {errors.root.message}
            </div>
          )}
          <div className="grid grid-cols-2 gap-3">
            <Input
              label={t('auth.firstName')}
              placeholder={t('auth.firstNamePlaceholder')}
              error={errors.firstName?.message}
              {...register('firstName')}
            />
            <Input
              label={t('auth.lastName')}
              placeholder={t('auth.lastNamePlaceholder')}
              error={errors.lastName?.message}
              {...register('lastName')}
            />
          </div>
          <Input
            label={t('auth.email')}
            type="email"
            placeholder={t('auth.emailPlaceholder')}
            error={errors.email?.message}
            {...register('email')}
          />
          <Input
            label={t('auth.password')}
            type="password"
            placeholder={t('auth.passwordMinPlaceholder')}
            error={errors.password?.message}
            {...register('password')}
          />
          <Input
            label={t('auth.confirmPassword')}
            type="password"
            placeholder={t('auth.confirmPasswordPlaceholder')}
            error={errors.confirmPassword?.message}
            {...register('confirmPassword')}
          />
          <Button type="submit" className="w-full" loading={isSubmitting}>
            {t('auth.registerButton')}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-text-muted">
          {t('auth.hasAccount')}{' '}
          <Link to="/login" className="font-medium text-primary hover:text-vibrant">
            {t('auth.signIn')}
          </Link>
        </p>
      </div>
    </div>
  )
}
