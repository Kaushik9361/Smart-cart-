'use client'

import { ButtonHTMLAttributes, forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/cn'
import { Loader2 } from 'lucide-react'

const buttonVariants = cva(
  'inline-flex items-center justify-center font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95',
  {
    variants: {
      variant: {
        primary:
          'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:from-indigo-700 hover:to-purple-700 focus:ring-indigo-500',
        secondary:
          'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-900 shadow-sm hover:shadow-md hover:from-gray-200 hover:to-gray-300 focus:ring-gray-500 border border-gray-300/50',
        success:
          'bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 hover:from-emerald-700 hover:to-green-700 focus:ring-emerald-500',
        danger:
          'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-lg shadow-red-500/30 hover:shadow-xl hover:shadow-red-500/40 hover:from-red-700 hover:to-rose-700 focus:ring-red-500',
        warning:
          'bg-gradient-to-r from-amber-500 to-yellow-500 text-white shadow-lg shadow-amber-500/30 hover:shadow-xl hover:shadow-amber-500/40 hover:from-amber-600 hover:to-yellow-600 focus:ring-amber-500',
        outline:
          'border-2 border-indigo-600 bg-transparent text-indigo-600 hover:bg-indigo-50 hover:border-indigo-700 focus:ring-indigo-500 dark:border-indigo-400 dark:text-indigo-400 dark:hover:bg-indigo-950/30',
        ghost:
          'bg-transparent text-gray-700 hover:bg-gradient-to-r hover:from-gray-100 hover:to-gray-200 focus:ring-gray-500 dark:text-gray-300 dark:hover:from-gray-800 dark:hover:to-gray-700',
        link:
          'bg-transparent underline-offset-4 hover:underline text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 focus:ring-0 focus:ring-offset-0',
      },
      size: {
        sm: 'text-xs px-3.5 py-2 rounded-lg gap-1.5',
        md: 'text-sm px-5 py-2.5 rounded-xl gap-2',
        lg: 'text-base px-6 py-3 rounded-xl gap-2.5',
        xl: 'text-lg px-8 py-4 rounded-2xl gap-3',
        icon: 'h-10 w-10 p-0 rounded-xl',
      },
      fullWidth: {
        true: 'w-full',
      },
      rounded: {
        default: 'rounded-xl',
        full: 'rounded-full',
        lg: 'rounded-2xl',
        sm: 'rounded-lg',
        none: 'rounded-none',
      },
      elevated: {
        true: 'shadow-xl',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      rounded: 'default',
    },
  }
)

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  rounded?: 'default' | 'full' | 'lg' | 'sm' | 'none'
  elevated?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    className, 
    children, 
    variant, 
    size, 
    fullWidth, 
    rounded,
    elevated,
    isLoading, 
    leftIcon, 
    rightIcon, 
    disabled, 
    ...props 
  }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          buttonVariants({ variant, size, fullWidth, rounded, elevated }), 
          isLoading && 'cursor-wait',
          className
        )}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span className="ml-2">{children}</span>
          </>
        ) : (
          <>
            {leftIcon && <span className="inline-flex">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="inline-flex">{rightIcon}</span>}
          </>
        )}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button