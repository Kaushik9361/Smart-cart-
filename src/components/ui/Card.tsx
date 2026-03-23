'use client'

import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/cn'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover3D?: boolean
  noPadding?: boolean
  variant?: 'default' | 'elevated' | 'outlined' | 'glass' | 'gradient'
  interactive?: boolean
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ 
    className, 
    children, 
    hover3D, 
    noPadding, 
    variant = 'default',
    interactive = false,
    ...props 
  }, ref) => {
    const variantStyles = {
      default: 'bg-white border border-gray-200/50 shadow-sm hover:shadow-md',
      elevated: 'bg-white shadow-xl hover:shadow-2xl border-0',
      outlined: 'bg-white border-2 border-gray-200 shadow-none hover:border-indigo-300',
      glass: 'bg-white/80 backdrop-blur-xl border border-white/20 shadow-lg hover:shadow-xl',
      gradient: 'bg-gradient-to-br from-indigo-50 to-purple-50 border-0 shadow-lg hover:shadow-xl',
    }

    return (
      <div
        ref={ref}
        className={cn(
          'rounded-2xl transition-all duration-300',
          variantStyles[variant],
          hover3D && 'transform hover:scale-105 hover:rotate-1 hover:shadow-2xl',
          interactive && 'cursor-pointer hover:scale-[1.02] active:scale-[0.98]',
          !noPadding && 'p-6',
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Card.displayName = 'Card'

export const CardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'flex flex-col space-y-1.5 pb-5 border-b border-gray-200/80',
        className
      )}
      {...props}
    />
  )
)
CardHeader.displayName = 'CardHeader'

export const CardTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn(
        'text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent',
        className
      )}
      {...props}
    />
  )
)
CardTitle.displayName = 'CardTitle'

export const CardDescription = forwardRef<
  HTMLParagraphElement,
  HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn('text-sm text-gray-500 leading-relaxed', className)}
    {...props}
  />
))
CardDescription.displayName = 'CardDescription'

export const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div 
      ref={ref} 
      className={cn('py-4 text-gray-700', className)} 
      {...props} 
    />
  )
)
CardContent.displayName = 'CardContent'

export const CardFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'flex items-center pt-5 mt-auto border-t border-gray-200/80',
        className
      )}
      {...props}
    />
  )
)
CardFooter.displayName = 'CardFooter'

// Media section for images/videos
export const CardMedia = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement> & { aspect?: 'square' | 'video' | 'portrait' }>(
  ({ className, aspect = 'video', ...props }, ref) => {
    const aspectStyles = {
      square: 'aspect-square',
      video: 'aspect-video',
      portrait: 'aspect-[3/4]',
    }

    return (
      <div
        ref={ref}
        className={cn(
          'relative overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200',
          aspectStyles[aspect],
          className
        )}
        {...props}
      />
    )
  }
)
CardMedia.displayName = 'CardMedia'

// Action section for buttons/links
export const CardActions = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'flex items-center gap-2 mt-4 flex-wrap',
        className
      )}
      {...props}
    />
  )
)
CardActions.displayName = 'CardActions'

// Badge for cards
export const CardBadge = forwardRef<HTMLSpanElement, HTMLAttributes<HTMLSpanElement> & { color?: 'primary' | 'success' | 'warning' | 'danger' | 'info' }>(
  ({ className, color = 'primary', ...props }, ref) => {
    const colorStyles = {
      primary: 'bg-indigo-100 text-indigo-700 border-indigo-200',
      success: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      warning: 'bg-amber-100 text-amber-700 border-amber-200',
      danger: 'bg-red-100 text-red-700 border-red-200',
      info: 'bg-sky-100 text-sky-700 border-sky-200',
    }

    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
          colorStyles[color],
          className
        )}
        {...props}
      />
    )
  }
)
CardBadge.displayName = 'CardBadge'

export default Card