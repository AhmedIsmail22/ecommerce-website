import { Link } from 'react-router-dom'
import Button from '@/components/ui/Button'

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-32 text-center">
      <h1 className="text-6xl font-bold text-dark">404</h1>
      <p className="mt-4 text-text-muted">
        The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link to="/">
        <Button className="mt-6">Back to Home</Button>
      </Link>
    </div>
  )
}
