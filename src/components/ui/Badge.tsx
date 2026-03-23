'use client'

import { HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/cn'

const badgeVariants = cva(
  'inline-flex items-center justify-center rounded-md font-medium transition-all duration-200',
  {
    variants: {
      variant: {
        default: 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-sm shadow-primary-500/30',
        secondary: 'bg-gradient-to-r from-gray-500 to-gray-600 text-white shadow-sm shadow-gray-500/30',
        success: 'bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-sm shadow-green-500/30',
        warning: 'bg-gradient-to-r from-amber-500 to-yellow-500 text-white shadow-sm shadow-yellow-500/30',
        danger: 'bg-gradient-to-r from-red-500 to-rose-500 text-white shadow-sm shadow-red-500/30',
        info: 'bg-gradient-to-r from-sky-500 to-blue-500 text-white shadow-sm shadow-blue-500/30',
        outline: 'border-2 border-gray-200 bg-white/90 backdrop-blur-sm text-gray-700 hover:bg-gray-50',
      },
      size: {
        sm: 'text-xs px-2.5 py-1',
        md: 'text-sm px-3 py-1.5',
        lg: 'text-base px-4 py-2',
      },
      pulse: {
        true: 'animate-pulse shadow-lg',
      },
      rounded: {
        default: 'rounded-md',
        full: 'rounded-full',
        lg: 'rounded-lg',
        sm: 'rounded-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
      rounded: 'default',
    },
  }
)

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  rounded?: 'default' | 'full' | 'lg' | 'sm'
}

export default function Badge({
  className,
  variant,
  size,
  pulse,
  rounded,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(badgeVariants({ variant, size, pulse, rounded }), className)}
      {...props}
    />
  )
}

export function StatusBadge({ status }: { status: string }) {
  const getVariant = () => {
    switch (status.toLowerCase()) {
      case 'active':
      case 'completed':
      case 'paid':
      case 'delivered':
        return 'success'
      case 'pending':
      case 'processing':
        return 'warning'
      case 'inactive':
      case 'cancelled':
      case 'failed':
      case 'refunded':
        return 'danger'
      default:
        return 'default'
    }
  }

  const getIcon = () => {
    switch (status.toLowerCase()) {
      case 'active':
      case 'completed':
      case 'paid':
      case 'delivered':
        return '✓'
      case 'pending':
      case 'processing':
        return '⋯'
      case 'inactive':
      case 'cancelled':
      case 'failed':
      case 'refunded':
        return '✕'
      default:
        return '•'
    }
  }

  return (
    <Badge variant={getVariant()} rounded="full" className="flex items-center gap-1.5">
      <span className="text-xs opacity-75">{getIcon()}</span>
      <span>{status.charAt(0).toUpperCase() + status.slice(1)}</span>
    </Badge>
  )
}

export function StockBadge({ quantity, threshold = 5 }: { quantity: number; threshold?: number }) {
  const getVariant = () => {
    if (quantity <= 0) return 'danger'
    if (quantity <= threshold) return 'warning'
    return 'success'
  }

  const getText = () => {
    if (quantity <= 0) return 'Out of Stock'
    if (quantity <= threshold) return `Low Stock (${quantity})`
    return `In Stock (${quantity})`
  }

  const getIcon = () => {
    if (quantity <= 0) return '⚫'
    if (quantity <= threshold) return '⚠️'
    return '✅'
  }

  return (
    <Badge 
      variant={getVariant()} 
      pulse={quantity <= 0} 
      rounded="lg"
      className="flex items-center gap-1.5 font-medium"
    >
      <span className="text-xs">{getIcon()}</span>
      <span>{getText()}</span>
    </Badge>
  )
}

// Additional specialized badges for different use cases
export function PriorityBadge({ priority }: { priority: 'low' | 'medium' | 'high' | 'urgent' }) {
  const variants = {
    low: 'secondary',
    medium: 'info',
    high: 'warning',
    urgent: 'danger',
  }

  const icons = {
    low: '↓',
    medium: '→',
    high: '↑',
    urgent: '!!',
  }

  return (
    <Badge variant={variants[priority] as any} rounded="full" className="flex items-center gap-1 uppercase tracking-wider text-xs">
      <span>{icons[priority]}</span>
      <span>{priority}</span>
    </Badge>
  )
}

export function DiscountBadge({ percentage }: { percentage: number }) {
  return (
    <Badge variant="danger" rounded="full" className="flex items-center gap-1">
      <span>🔥</span>
      <span>-{percentage}%</span>
    </Badge>
  )
}

export function NewBadge() {
  return (
    <Badge variant="info" rounded="full" className="flex items-center gap-1 animate-pulse">
      <span>✨</span>
      <span>NEW</span>
    </Badge>
  )
}