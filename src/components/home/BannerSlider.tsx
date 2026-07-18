import { useState, useEffect, useCallback, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useBanners } from '@/hooks/useBanners'
import Spinner from '@/components/ui/Spinner'
import type { Banner } from '@/types'

const AUTOPLAY_INTERVAL = 5000

function isExternalUrl(url: string) {
  return url.startsWith('http')
}

function BannerImage({ banner, className }: { banner: Banner; className?: string }) {
  const [imgSrc, setImgSrc] = useState(banner.mobile_image_url || banner.image_url)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    setImgSrc(banner.mobile_image_url || banner.image_url)
    setHasError(false)
  }, [banner])

  if (hasError) {
    return <div className={`bg-dark/10 ${className || ''}`} />
  }

  return (
    <img
      src={imgSrc}
      alt={banner.title}
      className={className}
      loading="lazy"
      onError={() => {
        setImgSrc(banner.image_url)
        setHasError(true)
      }}
    />
  )
}

export default function BannerSlider() {
  const { data: banners, isLoading } = useBanners()
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const touchStart = useRef<number | null>(null)
  const touchDelta = useRef(0)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mq.matches)
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const goNext = useCallback(() => {
    if (!banners || banners.length <= 1) return
    setCurrent((prev) => (prev + 1) % banners.length)
  }, [banners])

  const goPrev = useCallback(() => {
    if (!banners || banners.length <= 1) return
    setCurrent((prev) => (prev - 1 + banners.length) % banners.length)
  }, [banners])

  const goTo = useCallback((index: number) => {
    setCurrent(index)
  }, [])

  useEffect(() => {
    if (paused || prefersReducedMotion || !banners || banners.length <= 1) return
    const id = setInterval(goNext, AUTOPLAY_INTERVAL)
    return () => clearInterval(id)
  }, [paused, prefersReducedMotion, banners, goNext])

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX
    touchDelta.current = 0
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStart.current === null) return
    touchDelta.current = e.touches[0].clientX - touchStart.current
  }

  const handleTouchEnd = () => {
    if (Math.abs(touchDelta.current) > 50) {
      if (touchDelta.current > 0) {
        goPrev()
      } else {
        goNext()
      }
    }
    touchStart.current = null
    touchDelta.current = 0
  }

  if (isLoading) {
    return <Spinner className="py-32" />
  }

  if (!banners || banners.length === 0) return null

  if (banners.length === 1) {
    return <StaticHero banner={banners[0]} />
  }

  const transitionClass = prefersReducedMotion ? 'transition-none' : 'transition-opacity duration-500'

  return (
    <div
      className="relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      role="region"
      aria-label="Banner slider"
    >
      <div className="relative aspect-[16/9] w-full sm:aspect-[21/9]">
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className={`absolute inset-0 ${transitionClass} ${
              index === current ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <BannerImage
              banner={banner}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute inset-0 flex flex-col items-start justify-end p-6 sm:p-10 lg:p-16">
              <h2 className="max-w-xl text-2xl font-bold text-white sm:text-3xl lg:text-5xl">
                {banner.title}
              </h2>
              {banner.subtitle && (
                <p className="mt-2 max-w-lg text-sm text-white/80 sm:text-base lg:text-lg">
                  {banner.subtitle}
                </p>
              )}
              {banner.button_text && banner.button_url && (
                <div className="mt-4">
                  {isExternalUrl(banner.button_url) ? (
                    <a
                      href={banner.button_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-dark transition-colors hover:bg-vibrant sm:text-base"
                    >
                      {banner.button_text}
                    </a>
                  ) : (
                    <Link
                      to={banner.button_url}
                      className="inline-block rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-dark transition-colors hover:bg-vibrant sm:text-base"
                    >
                      {banner.button_text}
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Arrows */}
      <button
        onClick={goPrev}
        className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/40 ltr:left-3 rtl:left-auto rtl:right-3"
        aria-label="Previous banner"
      >
        <svg className="h-5 w-5 rtl:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={goNext}
        className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/40 ltr:right-3 rtl:right-auto rtl:left-3"
        aria-label="Next banner"
      >
        <svg className="h-5 w-5 rtl:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {banners.map((banner, index) => (
          <button
            key={banner.id}
            onClick={() => goTo(index)}
            className={`h-2.5 rounded-full transition-all ${
              index === current ? 'w-8 bg-primary' : 'w-2.5 bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Go to banner ${index + 1}`}
            aria-current={index === current ? 'true' : undefined}
          />
        ))}
      </div>
    </div>
  )
}

function StaticHero({ banner }: { banner: Banner }) {
  return (
    <div className="relative overflow-hidden">
      <div className="relative aspect-[16/9] w-full sm:aspect-[21/9]">
        <BannerImage
          banner={banner}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-start justify-end p-6 sm:p-10 lg:p-16">
          <h2 className="max-w-xl text-2xl font-bold text-white sm:text-3xl lg:text-5xl">
            {banner.title}
          </h2>
          {banner.subtitle && (
            <p className="mt-2 max-w-lg text-sm text-white/80 sm:text-base lg:text-lg">
              {banner.subtitle}
            </p>
          )}
          {banner.button_text && banner.button_url && (
            <div className="mt-4">
              {isExternalUrl(banner.button_url) ? (
                <a
                  href={banner.button_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-dark transition-colors hover:bg-vibrant sm:text-base"
                >
                  {banner.button_text}
                </a>
              ) : (
                <Link
                  to={banner.button_url}
                  className="inline-block rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-dark transition-colors hover:bg-vibrant sm:text-base"
                >
                  {banner.button_text}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
