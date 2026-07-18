import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  onClick?: () => void
}

export default function Card({
  children,
  className = '',
  hover = false,
  onClick,
}: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`rounded-xl border border-border bg-white shadow-sm ${
        hover
          ? 'cursor-pointer transition-shadow hover:shadow-md'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}
