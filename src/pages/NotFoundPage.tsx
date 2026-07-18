import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Button from '@/components/ui/Button'

export default function NotFoundPage() {
  const { t } = useTranslation()

  return (
    <div className="mx-auto max-w-md px-4 py-32 text-center">
      <h1 className="text-6xl font-bold text-dark">404</h1>
      <p className="mt-4 text-text-muted">
        {t('common.pageNotFound')}
      </p>
      <Link to="/">
        <Button className="mt-6">{t('common.backToHome')}</Button>
      </Link>
    </div>
  )
}
