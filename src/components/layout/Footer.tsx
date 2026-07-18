import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <h3 className="text-sm font-semibold text-dark">{t('footer.shop')}</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/products" className="text-sm text-text-muted hover:text-text">{t('footer.allProducts')}</Link></li>
              <li><Link to="/products?sort=newest" className="text-sm text-text-muted hover:text-text">{t('nav.newArrivals')}</Link></li>
              <li><Link to="/products?sort=rating" className="text-sm text-text-muted hover:text-text">{t('nav.bestSellers')}</Link></li>
              <li><Link to="/products?sort=price-asc" className="text-sm text-text-muted hover:text-text">{t('footer.sale')}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-dark">{t('footer.account')}</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/login" className="text-sm text-text-muted hover:text-text">{t('nav.signIn')}</Link></li>
              <li><Link to="/register" className="text-sm text-text-muted hover:text-text">{t('footer.register')}</Link></li>
              <li><Link to="/cart" className="text-sm text-text-muted hover:text-text">{t('nav.cart')}</Link></li>
              <li><Link to="/wishlist" className="text-sm text-text-muted hover:text-text">{t('nav.wishlist')}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-dark">{t('footer.help')}</h3>
            <ul className="mt-4 space-y-2">
              <li><span className="text-sm text-text-muted">{t('footer.faq')}</span></li>
              <li><span className="text-sm text-text-muted">{t('footer.shipping')}</span></li>
              <li><span className="text-sm text-text-muted">{t('footer.returns')}</span></li>
              <li><span className="text-sm text-text-muted">{t('footer.contactUs')}</span></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-dark">{t('footer.followUs')}</h3>
            <ul className="mt-4 space-y-2">
              <li><span className="text-sm text-text-muted">Instagram</span></li>
              <li><span className="text-sm text-text-muted">Twitter</span></li>
              <li><span className="text-sm text-text-muted">Facebook</span></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-text-muted">
          {t('footer.copyright', { year: new Date().getFullYear() })}
        </div>
      </div>
    </footer>
  )
}
