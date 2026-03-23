'use client'

import { cn } from '@/lib/cn'
import { Loader2 } from 'lucide-react'

export interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  label?: string
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'white'
}

const sizeClasses = {
  sm: 'h-4 w-4 border-2',
  md: 'h-6 w-6 border-2',
  lg: 'h-8 w-8 border-3',
  xl: 'h-12 w-12 border-4',
}

const variantClasses = {
  primary: 'border-indigo-200 border-t-indigo-600',
  secondary: 'border-gray-200 border-t-gray-600',
  success: 'border-green-200 border-t-green-600',
  warning: 'border-yellow-200 border-t-yellow-600',
  danger: 'border-red-200 border-t-red-600',
  white: 'border-white/30 border-t-white',
}

export function Spinner({ 
  size = 'md', 
  className, 
  label, 
  variant = 'primary' 
}: SpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className="relative">
        {/* Multi-layer spinner for modern effect */}
        <div
          className={cn(
            'rounded-full animate-spin-slow',
            sizeClasses[size],
            variantClasses[variant],
            className
          )}
        />
        
        {/* Inner dot for visual interest (optional) */}
        <div className={cn(
          'absolute inset-0 m-auto rounded-full bg-gradient-to-br from-white to-transparent',
          size === 'sm' && 'h-1 w-1',
          size === 'md' && 'h-1.5 w-1.5',
          size === 'lg' && 'h-2 w-2',
          size === 'xl' && 'h-3 w-3',
        )} />
      </div>
      
      {label && (
        <p className={cn(
          "font-medium animate-pulse",
          variant === 'white' ? 'text-white' : 'text-gray-600',
          size === 'sm' && 'text-xs',
          size === 'md' && 'text-sm',
          size === 'lg' && 'text-base',
          size === 'xl' && 'text-lg',
        )}>
          {label}
        </p>
      )}
    </div>
  )
}

// Default export for convenience
export default Spinner

export function LoadingDots({ 
  className,
  variant = 'primary'
}: { 
  className?: string
  variant?: 'primary' | 'secondary' | 'white'
}) {
  const dotColors = {
    primary: 'bg-indigo-600',
    secondary: 'bg-gray-600',
    white: 'bg-white',
  }

  return (
    <div className={cn('flex space-x-1', className)}>
      <span className={cn(
        'w-2 h-2 rounded-full animate-bounce',
        dotColors[variant],
        'animation-delay-0'
      )} />
      <span className={cn(
        'w-2 h-2 rounded-full animate-bounce',
        dotColors[variant],
        'animation-delay-150'
      )} />
      <span className={cn(
        'w-2 h-2 rounded-full animate-bounce',
        dotColors[variant],
        'animation-delay-300'
      )} />
    </div>
  )
}

export function FullPageSpinner({ 
  label = 'Loading...',
  variant = 'primary'
}: { 
  label?: string
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger'
}) {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border border-white/20">
        <div className="text-center">
          <Spinner size="xl" variant={variant} />
          {label && (
            <div className="mt-6 space-y-2">
              <p className={cn(
                "text-lg font-semibold",
                variant === 'white' ? 'text-white' : 'text-white'
              )}>
                {label}
              </p>
              <LoadingDots variant="white" className="justify-center" />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function SkeletonLoader({ 
  className,
  variant = 'default'
}: { 
  className?: string
  variant?: 'default' | 'card' | 'text' | 'circle'
}) {
  const variantClasses = {
    default: 'bg-gradient-to-r from-gray-200 to-gray-300',
    card: 'bg-gradient-to-br from-gray-100 to-gray-200',
    text: 'bg-gradient-to-r from-gray-200 to-gray-100 h-4',
    circle: 'bg-gradient-to-br from-gray-200 to-gray-300 rounded-full',
  }

  return (
    <div
      className={cn(
        'animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent',
        variantClasses[variant],
        className
      )}
    />
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300">
      <SkeletonLoader variant="card" className="h-64 w-full" />
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <SkeletonLoader variant="text" className="h-5 w-16" />
          <SkeletonLoader variant="text" className="h-5 w-16" />
        </div>
        <SkeletonLoader variant="text" className="h-7 w-3/4 mb-2" />
        <SkeletonLoader variant="text" className="h-4 w-full mb-1" />
        <SkeletonLoader variant="text" className="h-4 w-2/3 mb-4" />
        
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
          <div>
            <SkeletonLoader variant="text" className="h-4 w-16 mb-1" />
            <SkeletonLoader variant="text" className="h-6 w-20" />
          </div>
          <SkeletonLoader variant="card" className="h-10 w-28 rounded-xl" />
        </div>
      </div>
    </div>
  )
}

// Table Row Skeleton
export function TableRowSkeleton({ columns = 4 }: { columns?: number }) {
  return (
    <div className="flex items-center space-x-4 p-4 border-b border-gray-100">
      {Array.from({ length: columns }).map((_, i) => (
        <SkeletonLoader 
          key={i} 
          variant="text" 
          className={cn(
            "h-6",
            i === 0 ? 'w-1/4' : 'w-1/6'
          )} 
        />
      ))}
    </div>
  )
}

// Avatar Skeleton
export function AvatarSkeleton({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-12 w-12',
    lg: 'h-16 w-16',
  }

  return (
    <SkeletonLoader 
      variant="circle" 
      className={cn(sizeClasses[size], 'rounded-full')} 
    />
  )
}

// List Skeleton
export function ListSkeleton({ items = 5 }: { items?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: items }).map((_, i) => (
        <div key={i} className="flex items-center space-x-4">
          <AvatarSkeleton size="sm" />
          <div className="flex-1 space-y-2">
            <SkeletonLoader variant="text" className="h-4 w-3/4" />
            <SkeletonLoader variant="text" className="h-3 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  )
}

// Add required CSS animations
const styles = `
  @keyframes spin-slow {
    to { transform: rotate(360deg); }
  }
  
  @keyframes shimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }
  
  .animate-spin-slow {
    animation: spin-slow 1s linear infinite;
  }
  
  .animate-shimmer {
    position: relative;
    overflow: hidden;
  }
  
  .animate-shimmer::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
    animation: shimmer 1.5s infinite;
  }
  
  .animation-delay-0 { animation-delay: 0s; }
  .animation-delay-150 { animation-delay: 150ms; }
  .animation-delay-300 { animation-delay: 300ms; }
`

// Add styles to document (optional - can be added to global CSS instead)
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style')
  styleElement.innerHTML = styles
  document.head.appendChild(styleElement)
}