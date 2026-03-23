'use client'

import { useState, useEffect, createContext, useContext, ReactNode } from 'react'
import { X, CheckCircle, AlertCircle, Info, XCircle, Bell } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/cn'

export type ToastType = 'success' | 'error' | 'warning' | 'info'

export interface Toast {
  id: string
  message: string
  type: ToastType
  duration?: number
}

interface ToastContextType {
  toasts: Toast[]
  addToast: (message: string, type?: ToastType, duration?: number) => void
  removeToast: (id: string) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const addToast = (message: string, type: ToastType = 'info', duration: number = 5000) => {
    const id = Date.now().toString()
    const toast: Toast = { id, message, type, duration }
    setToasts((prev) => [...prev, toast])
  }

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </ToastContext.Provider>
  )
}

function ToastContainer({ toasts, removeToast }: { toasts: Toast[]; removeToast: (id: string) => void }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 space-y-3">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
        ))}
      </AnimatePresence>
    </div>
  )
}

function ToastItem({ toast, onClose }: { toast: Toast; onClose: () => void }) {
  useEffect(() => {
    if (toast.duration) {
      const timer = setTimeout(onClose, toast.duration)
      return () => clearTimeout(timer)
    }
  }, [toast.duration, onClose])

  const icons = {
    success: <CheckCircle className="h-5 w-5" />,
    error: <XCircle className="h-5 w-5" />,
    warning: <AlertCircle className="h-5 w-5" />,
    info: <Info className="h-5 w-5" />,
  }

  const gradients = {
    success: 'from-emerald-500 to-green-500',
    error: 'from-red-500 to-rose-500',
    warning: 'from-amber-500 to-yellow-500',
    info: 'from-blue-500 to-indigo-500',
  }

  const backgrounds = {
    success: 'bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-200',
    error: 'bg-gradient-to-br from-red-50 to-rose-50 border-red-200',
    warning: 'bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200',
    info: 'bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200',
  }

  const progressColors = {
    success: 'bg-gradient-to-r from-emerald-500 to-green-500',
    error: 'bg-gradient-to-r from-red-500 to-rose-500',
    warning: 'bg-gradient-to-r from-amber-500 to-yellow-500',
    info: 'bg-gradient-to-r from-blue-500 to-indigo-500',
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 100, scale: 0.8 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 50, scale: 0.8 }}
      transition={{ 
        duration: 0.4, 
        type: 'spring', 
        damping: 25,
        stiffness: 200
      }}
      className={cn(
        'relative flex items-center gap-3 min-w-[320px] max-w-md p-4 rounded-xl shadow-xl overflow-hidden',
        'backdrop-blur-sm border',
        backgrounds[toast.type]
      )}
    >
      {/* Left accent bar */}
      <div className={cn(
        'absolute left-0 top-0 bottom-0 w-1.5',
        toast.type === 'success' && 'bg-gradient-to-b from-emerald-500 to-green-500',
        toast.type === 'error' && 'bg-gradient-to-b from-red-500 to-rose-500',
        toast.type === 'warning' && 'bg-gradient-to-b from-amber-500 to-yellow-500',
        toast.type === 'info' && 'bg-gradient-to-b from-blue-500 to-indigo-500',
      )} />

      {/* Icon with gradient background */}
      <div className={cn(
        'relative flex items-center justify-center p-2.5 rounded-lg',
        'bg-gradient-to-br shadow-lg',
        gradients[toast.type],
        'text-white'
      )}>
        {icons[toast.type]}
      </div>

      {/* Content */}
      <div className="flex-1">
        <p className="text-sm font-semibold text-gray-900 capitalize mb-0.5">
          {toast.type}
        </p>
        <p className="text-sm text-gray-600">{toast.message}</p>
      </div>

      {/* Close button */}
      <button
        onClick={onClose}
        className="relative p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-white/50 transition-all duration-200 group"
      >
        <X className="h-4 w-4 group-hover:scale-110 group-hover:rotate-90 transition-all duration-200" />
      </button>

      {/* Progress bar */}
      {toast.duration && toast.duration > 0 && (
        <motion.div
          initial={{ width: '100%' }}
          animate={{ width: '0%' }}
          transition={{ duration: toast.duration / 1000, ease: 'linear' }}
          className={cn(
            'absolute bottom-0 left-0 h-1',
            progressColors[toast.type]
          )}
        />
      )}
    </motion.div>
  )
}

// Standalone toast function for server actions
export function showToast(message: string, type: ToastType = 'info') {
  if (typeof window !== 'undefined') {
    const event = new CustomEvent('toast', { detail: { message, type } })
    window.dispatchEvent(event)
  }
}

// Toast variants for different use cases
export function SuccessToast({ message, onClose }: { message: string; onClose?: () => void }) {
  return (
    <ToastItem 
      toast={{ id: 'temp', message, type: 'success', duration: 5000 }} 
      onClose={onClose || (() => {})} 
    />
  )
}

export function ErrorToast({ message, onClose }: { message: string; onClose?: () => void }) {
  return (
    <ToastItem 
      toast={{ id: 'temp', message, type: 'error', duration: 5000 }} 
      onClose={onClose || (() => {})} 
    />
  )
}

export function WarningToast({ message, onClose }: { message: string; onClose?: () => void }) {
  return (
    <ToastItem 
      toast={{ id: 'temp', message, type: 'warning', duration: 5000 }} 
      onClose={onClose || (() => {})} 
    />
  )
}

export function InfoToast({ message, onClose }: { message: string; onClose?: () => void }) {
  return (
    <ToastItem 
      toast={{ id: 'temp', message, type: 'info', duration: 5000 }} 
      onClose={onClose || (() => {})} 
    />
  )
}