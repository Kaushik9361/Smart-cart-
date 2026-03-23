'use client'

import { InputHTMLAttributes, forwardRef, useEffect, useState } from 'react'
import { Check, Minus } from 'lucide-react'
import { cn } from '@/lib/cn'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
  error?: string
  indeterminate?: boolean
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'rounded' | 'card'
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ 
    className, 
    label, 
    error, 
    indeterminate = false,
    size = 'md',
    variant = 'default',
    checked: controlledChecked,
    onChange,
    disabled,
    id,
    ...props 
  }, ref) => {
    const [isChecked, setIsChecked] = useState(controlledChecked || false)

    // Sync with controlled checked prop
    useEffect(() => {
      if (controlledChecked !== undefined) {
        setIsChecked(controlledChecked)
      }
    }, [controlledChecked])

    const sizeStyles = {
      sm: 'h-4 w-4',
      md: 'h-5 w-5',
      lg: 'h-6 w-6',
    }

    const variantStyles = {
      default: 'rounded border-2',
      rounded: 'rounded-full border-2',
      card: 'rounded-lg border-2',
    }

    const checkIconSizes = {
      sm: 'h-3 w-3',
      md: 'h-4 w-4',
      lg: 'h-5 w-5',
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newChecked = e.target.checked
      if (controlledChecked === undefined) {
        setIsChecked(newChecked)
      }
      onChange?.(e)
    }

    return (
      <div className="relative">
        <div className={cn(
          "flex items-start gap-3",
          disabled && "opacity-60 cursor-not-allowed"
        )}>
          <div className="relative flex items-center justify-center">
            <input
              type="checkbox"
              ref={ref}
              checked={isChecked}
              onChange={handleChange}
              disabled={disabled}
              id={id}
              className={cn(
                'appearance-none peer cursor-pointer transition-all duration-200',
                'border-2 border-gray-300 bg-white',
                'hover:border-indigo-400 hover:bg-indigo-50',
                'focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-white',
                'disabled:cursor-not-allowed disabled:hover:border-gray-300 disabled:hover:bg-white',
                sizeStyles[size],
                variantStyles[variant],
                error && 'border-red-400 hover:border-red-500 focus:ring-red-500',
                isChecked && '!border-indigo-600 !bg-indigo-600 hover:!bg-indigo-700 hover:!border-indigo-700',
                disabled && isChecked && '!bg-gray-400 !border-gray-400 hover:!bg-gray-400',
                className
              )}
              {...props}
            />
            
            {/* Check icon with animation */}
            <div className={cn(
              'absolute pointer-events-none text-white transform transition-all duration-200',
              'scale-0 peer-checked:scale-100',
              checkIconSizes[size]
            )}>
              {indeterminate ? (
                <Minus className="w-full h-full" strokeWidth={3} />
              ) : (
                <Check className="w-full h-full" strokeWidth={3} />
              )}
            </div>
          </div>

          {/* Label section */}
          {label && (
            <div className="flex-1">
              <label
                htmlFor={id}
                className={cn(
                  'font-medium cursor-pointer select-none transition-colors duration-200',
                  size === 'sm' && 'text-sm',
                  size === 'md' && 'text-base',
                  size === 'lg' && 'text-lg',
                  disabled ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700 hover:text-indigo-600',
                  isChecked && !disabled && 'text-indigo-600'
                )}
              >
                {label}
              </label>
              
              {/* Error message */}
              {error && (
                <p className={cn(
                  'text-red-500 mt-1',
                  size === 'sm' && 'text-xs',
                  size === 'md' && 'text-sm',
                  size === 'lg' && 'text-base'
                )}>
                  {error}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Optional helper text or description */}
        {props['aria-describedby'] && !error && (
          <p className="text-sm text-gray-500 mt-1 ml-8">
            {props['aria-describedby']}
          </p>
        )}
      </div>
    )
  }
)

Checkbox.displayName = 'Checkbox'

// Radio-style checkbox group
export const CheckboxGroup = forwardRef<
  HTMLDivElement,
  {
    options: Array<{ value: string; label: string }>
    selectedValues?: string[]
    onChange?: (values: string[]) => void
    direction?: 'row' | 'column'
    size?: 'sm' | 'md' | 'lg'
    variant?: 'default' | 'rounded' | 'card'
    error?: string
    disabled?: boolean
  }
>(({ 
  options, 
  selectedValues = [], 
  onChange, 
  direction = 'column',
  size = 'md',
  variant = 'default',
  error,
  disabled,
  ...props 
}, ref) => {
  const handleChange = (value: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked
    if (checked) {
      onChange?.([...selectedValues, value])
    } else {
      onChange?.(selectedValues.filter(v => v !== value))
    }
  }

  return (
    <div ref={ref} className="space-y-2">
      <div className={cn(
        'flex gap-4',
        direction === 'column' ? 'flex-col' : 'flex-row flex-wrap'
      )}>
        {options.map((option) => (
          <Checkbox
            key={option.value}
            id={`checkbox-${option.value}`}
            label={option.label}
            checked={selectedValues.includes(option.value)}
            onChange={(e) => handleChange(option.value, e)}
            size={size}
            variant={variant}
            disabled={disabled}
            {...props}
          />
        ))}
      </div>
      {error && (
        <p className="text-sm text-red-500 mt-1">{error}</p>
      )}
    </div>
  )
})

CheckboxGroup.displayName = 'CheckboxGroup'

export default Checkbox