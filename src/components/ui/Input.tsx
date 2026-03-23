'use client'

import { InputHTMLAttributes, forwardRef, useState } from 'react'
import { cn } from '@/lib/cn'
import { Eye, EyeOff, AlertCircle, CheckCircle } from 'lucide-react'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  success?: boolean
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'filled' | 'outline' | 'flushed'
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'full'
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ 
    className, 
    label, 
    error, 
    helperText, 
    leftIcon, 
    rightIcon,
    success,
    size = 'md',
    variant = 'default',
    rounded = 'lg',
    type,
    ...props 
  }, ref) => {
    const [showPassword, setShowPassword] = useState(false)
    const isPassword = type === 'password'
    
    const sizeStyles = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2.5 text-base',
      lg: 'px-5 py-3 text-lg',
    }

    const variantStyles = {
      default: 'bg-white border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20',
      filled: 'bg-gray-100 border-2 border-transparent focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20',
      outline: 'bg-transparent border-2 border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20',
      flushed: 'bg-transparent border-b-2 border-gray-300 rounded-none px-0 focus:border-indigo-500 focus:ring-0',
    }

    const roundedStyles = {
      none: 'rounded-none',
      sm: 'rounded-md',
      md: 'rounded-lg',
      lg: 'rounded-xl',
      full: 'rounded-full',
    }

    const iconSizes = {
      sm: 'h-4 w-4',
      md: 'h-5 w-5',
      lg: 'h-6 w-6',
    }

    // Determine status icon
    const getStatusIcon = () => {
      if (error) return <AlertCircle className={cn(iconSizes[size], 'text-red-500')} />
      if (success) return <CheckCircle className={cn(iconSizes[size], 'text-green-500')} />
      return null
    }

    const statusIcon = getStatusIcon()
    const hasRightIcon = rightIcon || statusIcon || isPassword

    return (
      <div className="w-full space-y-1.5">
        {/* Label */}
        {label && (
          <label className="block text-sm font-medium text-gray-700">
            {label}
            {props.required && (
              <span className="text-red-500 ml-1">*</span>
            )}
          </label>
        )}

        {/* Input Container */}
        <div className="relative group">
          {/* Left Icon */}
          {leftIcon && (
            <div className={cn(
              'absolute left-0 top-1/2 -translate-y-1/2 flex items-center pointer-events-none text-gray-400',
              size === 'sm' && 'pl-3',
              size === 'md' && 'pl-4',
              size === 'lg' && 'pl-5',
            )}>
              {leftIcon}
            </div>
          )}

          {/* Input */}
          <input
            ref={ref}
            type={isPassword && showPassword ? 'text' : type}
            className={cn(
              'block w-full transition-all duration-200 placeholder:text-gray-400',
              'disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed disabled:border-gray-200',
              'read-only:bg-gray-50 read-only:text-gray-600 read-only:cursor-default',
              sizeStyles[size],
              variantStyles[variant],
              roundedStyles[rounded],
              leftIcon && (size === 'sm' ? 'pl-10' : size === 'md' ? 'pl-12' : 'pl-14'),
              (hasRightIcon) && (size === 'sm' ? 'pr-10' : size === 'md' ? 'pr-12' : 'pr-14'),
              error && 'border-red-500 focus:border-red-500 focus:ring-red-500/20',
              success && 'border-green-500 focus:border-green-500 focus:ring-green-500/20',
              variant === 'flushed' && 'px-0',
              className
            )}
            {...props}
          />

          {/* Right Icon Area (includes status and password toggle) */}
          {(hasRightIcon) && (
            <div className={cn(
              'absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-1',
              size === 'sm' && 'pr-3',
              size === 'md' && 'pr-4',
              size === 'lg' && 'pr-5',
            )}>
              {/* Status Icon */}
              {statusIcon && (
                <div className="flex items-center">
                  {statusIcon}
                </div>
              )}

              {/* Custom Right Icon */}
              {rightIcon && !isPassword && (
                <div className="flex items-center text-gray-400">
                  {rightIcon}
                </div>
              )}

              {/* Password Toggle */}
              {isPassword && (
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="flex items-center text-gray-400 hover:text-indigo-600 transition-colors focus:outline-none"
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <EyeOff className={iconSizes[size]} />
                  ) : (
                    <Eye className={iconSizes[size]} />
                  )}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Helper Text or Error */}
        {(error || helperText) && (
          <div className="flex items-center gap-1.5">
            {error ? (
              <>
                <AlertCircle className="h-3.5 w-3.5 text-red-500" />
                <p className="text-sm text-red-600">{error}</p>
              </>
            ) : (
              helperText && (
                <p className="text-sm text-gray-500">{helperText}</p>
              )
            )}
          </div>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input