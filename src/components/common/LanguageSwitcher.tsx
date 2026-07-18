import { useTranslation } from 'react-i18next'

export default function LanguageSwitcher() {
  const { i18n } = useTranslation()
  const currentLang = i18n.language?.startsWith('ar') ? 'ar' : 'en'

  const toggleLanguage = () => {
    const newLang = currentLang === 'ar' ? 'en' : 'ar'
    i18n.changeLanguage(newLang)
  }

  return (
    <button
      onClick={toggleLanguage}
      className="rounded-md px-2 py-1 text-sm font-medium text-text-muted transition-colors hover:bg-light hover:text-text"
      aria-label={`Switch to ${currentLang === 'ar' ? 'English' : 'Arabic'}`}
    >
      {currentLang === 'ar' ? 'EN' : 'AR'}
    </button>
  )
}
