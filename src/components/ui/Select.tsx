'use client'

import { SelectHTMLAttributes, forwardRef, useState } from 'react'
import { ChevronDown, AlertCircle, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/cn'

export interface SelectOption {
  value: string | number
  label: string
  disabled?: boolean
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: string
  error?: string
  helperText?: string
  options: SelectOption[]
  placeholder?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'filled' | 'outline' | 'flushed'
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'full'
  success?: boolean
}

const sizeClasses = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-5 py-3 text-base',
}

const variantClasses = {
  default: 'bg-white border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20',
  filled: 'bg-gray-100 border-2 border-transparent focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20',
  outline: 'bg-transparent border-2 border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20',
  flushed: 'bg-transparent border-b-2 border-gray-300 rounded-none px-0 focus:border-indigo-500 focus:ring-0',
}

const roundedClasses = {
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

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ 
    className, 
    label, 
    error, 
    helperText, 
    options, 
    placeholder, 
    size = 'md',
    variant = 'default',
    rounded = 'lg',
    success,
    disabled,
    value,
    ...props 
  }, ref) => {
    const [isFocused, setIsFocused] = useState(false)

    // Determine if we should show status icon
    const showStatusIcon = error || success

    return (
      <div className="w-full space-y-1.5">
        {/* Label */}
        {label && (
          <label className={cn(
            "block font-medium transition-colors duration-200",
            size === 'sm' && 'text-xs',
            size === 'md' && 'text-sm',
            size === 'lg' && 'text-base',
            disabled ? 'text-gray-400' : 'text-gray-700',
            error && 'text-red-600'
          )}>
            {label}
            {props.required && (
              <span className="text-red-500 ml-1">*</span>
            )}
          </label>
        )}

        {/* Select Container */}
        <div className="relative group">
          <select
            ref={ref}
            disabled={disabled}
            value={value}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className={cn(
              'block w-full appearance-none cursor-pointer transition-all duration-200',
              'placeholder:text-gray-400 focus:outline-none',
              'disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed disabled:border-gray-200',
              sizeClasses[size],
              variantClasses[variant],
              roundedClasses[rounded],
              error && 'border-red-500 focus:border-red-500 focus:ring-red-500/20',
              success && 'border-green-500 focus:border-green-500 focus:ring-green-500/20',
              showStatusIcon ? 'pr-12' : 'pr-10',
              variant === 'flushed' && 'px-0',
              className
            )}
            {...props}
          >
            {placeholder && (
              <option value="" disabled className="text-gray-400">
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
                className="py-2"
              >
                {option.label}
              </option>
            ))}
          </select>

          {/* Dropdown Icon with Animation */}
          <div className={cn(
            "absolute inset-y-0 right-0 flex items-center transition-all duration-200",
            isFocused && "transform rotate-180",
            showStatusIcon ? 'pr-8' : 'pr-3',
          )}>
            <ChevronDown className={cn(
              iconSizes[size],
              error ? 'text-red-500' : success ? 'text-green-500' : 'text-gray-400 group-hover:text-gray-600'
            )} />
          </div>

          {/* Status Icons */}
          {showStatusIcon && (
            <div className="absolute inset-y-0 right-0 flex items-center pr-3">
              {error ? (
                <AlertCircle className={cn(iconSizes[size], 'text-red-500')} />
              ) : success ? (
                <CheckCircle className={cn(iconSizes[size], 'text-green-500')} />
              ) : null}
            </div>
          )}

          {/* Focus ring effect for flushed variant */}
          {variant === 'flushed' && isFocused && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 transform scale-x-100 transition-transform duration-300"></div>
          )}
        </div>

        {/* Helper Text or Error */}
        {(error || helperText) && (
          <div className="flex items-center gap-1.5 mt-1">
            {error ? (
              <>
                <AlertCircle className="h-3.5 w-3.5 text-red-500" />
                <p className={cn(
                  "text-red-600",
                  size === 'sm' && 'text-xs',
                  size === 'md' && 'text-sm',
                  size === 'lg' && 'text-base',
                )}>
                  {error}
                </p>
              </>
            ) : (
              helperText && (
                <p className={cn(
                  "text-gray-500",
                  size === 'sm' && 'text-xs',
                  size === 'md' && 'text-sm',
                  size === 'lg' && 'text-base',
                )}>
                  {helperText}
                </p>
              )
            )}
          </div>
        )}

        {/* Selected count indicator (optional enhancement) */}
        {value && !error && !helperText && (
          <p className="text-xs text-gray-400 mt-1">
            Selected: {options.find(opt => opt.value === value)?.label}
          </p>
        )}
      </div>
    )
  }
)

Select.displayName = 'Select'

// Grouped Select Component
export const SelectGroup = forwardRef<
  HTMLSelectElement,
  SelectProps & {
    groupLabel?: string
    options: SelectOption[]
  }
>(({ groupLabel, options, ...props }, ref) => {
  return (
    <select ref={ref} {...props}>
      {groupLabel && (
        <optgroup label={groupLabel} className="font-semibold text-gray-700">
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
              className="py-1"
            >
              {option.label}
            </option>
          ))}
        </optgroup>
      )}
    </select>
  )
})

SelectGroup.displayName = 'SelectGroup'

export default Select