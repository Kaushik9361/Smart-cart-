'use client'

import { ReactNode, useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/cn'
import { motion, AnimatePresence } from 'framer-motion'

export interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  showCloseButton?: boolean
  closeOnOverlayClick?: boolean
}

const sizeClasses = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  full: 'max-w-4xl',
}

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  showCloseButton = true,
  closeOnOverlayClick = true,
}: ModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-sm z-50"
            onClick={closeOnOverlayClick ? onClose : undefined}
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-4">
              <motion.div
                ref={modalRef}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{ 
                  duration: 0.4, 
                  type: 'spring', 
                  damping: 30,
                  stiffness: 300
                }}
                className={cn(
                  'relative transform overflow-hidden rounded-2xl bg-white shadow-2xl',
                  'w-full border border-gray-100/20',
                  sizeClasses[size]
                )}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Decorative gradient line at top */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>

                {/* Header */}
                {(title || showCloseButton) && (
                  <div className="px-6 py-5 border-b border-gray-100">
                    <div className="flex items-center justify-between">
                      {title && (
                        <div className="flex items-center gap-2">
                          <div className="w-1 h-6 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full"></div>
                          <h3 className="text-xl font-semibold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                            {title}
                          </h3>
                        </div>
                      )}
                      {showCloseButton && (
                        <button
                          type="button"
                          className={cn(
                            "ml-auto rounded-xl p-2 text-gray-400",
                            "hover:bg-gradient-to-br hover:from-gray-100 hover:to-gray-200",
                            "hover:text-gray-600 transition-all duration-200",
                            "focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2",
                            "group"
                          )}
                          onClick={onClose}
                        >
                          <span className="sr-only">Close</span>
                          <X className="h-5 w-5 group-hover:scale-110 group-hover:rotate-90 transition-all duration-200" />
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Content */}
                <div className={cn(
                  "px-6 py-6",
                  "max-h-[calc(100vh-200px)] overflow-y-auto",
                  "scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
                )}>
                  {children}
                </div>

                {/* Optional subtle gradient at bottom for depth */}
                <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-gray-50 to-transparent pointer-events-none"></div>
              </motion.div>
            </div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}