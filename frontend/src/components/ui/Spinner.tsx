import { cn } from '@/utils/cn'

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function Spinner({ size = 'md', className }: SpinnerProps) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  }

  return (
    <div className={cn('animate-spin rounded-full border-4 border-teal border-t-transparent', sizeClasses[size], className)} />
  )
}

export function LoadingScreen() {
  return (
    <div className="flex h-screen items-center justify-center bg-warm">
      <div className="text-center">
        <Spinner size="lg" />
        <p className="mt-4 text-navy font-medium">Chargement...</p>
      </div>
    </div>
  )
}
