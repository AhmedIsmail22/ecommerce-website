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
import {useTitle} from '@/hooks/useTitle';


export default function LoginPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const login = useAuthStore((s) => s.login)

  
  useTitle(t('auth.login') || 'تسجيل الدخول');

  const loginSchema = z.object({
    email: z.string().email(t('auth.email')),
    password: z.string().min(6, t('auth.password')),
  })

  type LoginFormData = z.infer<typeof loginSchema>

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginFormData) => {
    try {
      const response = await api.post('/login', data)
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
          {t('auth.loginTitle')}
        </h1>
        <p className="mt-2 text-center text-sm text-text-muted">
          {t('auth.loginSubtitle')}
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
          {errors.root && (
            <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {errors.root.message}
            </div>
          )}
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
            placeholder={t('auth.passwordPlaceholder')}
            error={errors.password?.message}
            {...register('password')}
          />
          <Button type="submit" className="w-full" loading={isSubmitting}>
            {t('auth.loginButton')}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-text-muted">
          {t('auth.noAccount')}{' '}
          <Link to="/register" className="font-medium text-primary hover:text-vibrant">
            {t('auth.signUp')}
          </Link>
        </p>
      </div>
    </div>
  )
}
