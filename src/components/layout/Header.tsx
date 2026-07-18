import { Link } from 'react-router-dom'
import { useCartStore } from '@/stores/cartStore'
import { useAuthStore } from '@/stores/authStore'
import { useTranslation } from 'react-i18next'
import { useState, useEffect, useRef } from 'react'
import LanguageSwitcher from '@/components/common/LanguageSwitcher'

export default function Header() {
  const { t } = useTranslation()
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const itemCount = useCartStore((s) => s.getItemCount())
  const user = useAuthStore((s) => s.user)
  const token = useAuthStore((s) => s.token)
  const logout = useAuthStore((s) => s.logout)
  const isAuthenticated = !!token
  const userMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!userMenuOpen) return
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [userMenuOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-xl font-bold tracking-tight text-dark">
          {t("common.appName")}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link
            to="/products"
            className="text-sm font-medium text-text-muted transition-colors hover:text-text"
          >
            {t('nav.shop')}
          </Link>
          <Link
            to="/products?sort=newest"
            className="text-sm font-medium text-text-muted transition-colors hover:text-text"
          >
            {t('nav.newArrivals')}
          </Link>
          <Link
            to="/products?sort=rating"
            className="text-sm font-medium text-text-muted transition-colors hover:text-text"
          >
            {t('nav.bestSellers')}
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <LanguageSwitcher />

          <Link
            to="/wishlist"
            className="text-text-muted transition-colors hover:text-text"
            aria-label={t('nav.wishlist')}
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          </Link>

          <Link
            to="/cart"
            className="relative text-text-muted transition-colors hover:text-text"
            aria-label={t('nav.cart')}
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
            </svg>
            {itemCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-dark">
                {itemCount}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 text-sm font-medium text-text-muted hover:text-text"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-dark">
                  {user?.firstName?.[0]}
                  {user?.lastName?.[0]}
                </div>
              </button>
              {userMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 rounded-lg border border-border bg-white py-1 shadow-lg">
                  <Link to="/account" className="block px-4 py-2 text-sm text-text-muted hover:bg-light" onClick={() => setUserMenuOpen(false)}>
                    {t('nav.myAccount')}
                  </Link>
                  <Link to="/orders" className="block px-4 py-2 text-sm text-text-muted hover:bg-light" onClick={() => setUserMenuOpen(false)}>
                    {t('nav.orders')}
                  </Link>
                  <hr className="my-1 border-border" />
                  <button onClick={() => { logout(); setUserMenuOpen(false) }} className="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-light">
                    {t('nav.signOut')}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="rounded-lg bg-dark px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-dark/80"
            >
              {t('nav.signIn')}
            </Link>
          )}

          <button
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            className="md:hidden text-text-muted"
            aria-label="Toggle menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d={mobileNavOpen ? "M6 18L18 6M6 6l12 12" : "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"} />
            </svg>
          </button>
        </div>
      </div>

      {mobileNavOpen && (
        <nav className="border-t border-border bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <Link
              to="/products"
              className="text-sm font-medium text-text-muted transition-colors hover:text-text"
              onClick={() => setMobileNavOpen(false)}
            >
              {t('nav.shop')}
            </Link>
            <Link
              to="/products?sort=newest"
              className="text-sm font-medium text-text-muted transition-colors hover:text-text"
              onClick={() => setMobileNavOpen(false)}
            >
              {t('nav.newArrivals')}
            </Link>
            <Link
              to="/products?sort=rating"
              className="text-sm font-medium text-text-muted transition-colors hover:text-text"
              onClick={() => setMobileNavOpen(false)}
            >
              {t('nav.bestSellers')}
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
