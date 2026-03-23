'use client'

import { useState, useRef } from 'react'
import { Upload, X, Image as ImageIcon, Camera, Trash2 } from 'lucide-react'
import { Button } from './Button'
import Image from 'next/image'

interface ImageUploadProps {
  value?: string
  onChange: (url: string) => void
  onRemove?: () => void
  disabled?: boolean
  className?: string
}

export function ImageUpload({
  value,
  onChange,
  onRemove,
  disabled = false,
  className = '',
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file')
      return
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB')
      return
    }

    setError(null)
    setUploading(true)

    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Upload failed')
      }

      onChange(data.url)
    } catch (err) {
      console.error('Upload error:', err)
      setError(err instanceof Error ? err.message : 'Failed to upload image')
    } finally {
      setUploading(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleRemove = async () => {
    if (!value || !onRemove) return

    try {
      // Extract filename from URL
      const filename = value.split('/').pop()
      if (filename) {
        await fetch(`/api/upload?filename=${filename}`, {
          method: 'DELETE',
        })
      }
      onRemove()
    } catch (err) {
      console.error('Error removing image:', err)
    }
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {value ? (
        <div className="relative group">
          <div className="relative w-full h-72 rounded-2xl overflow-hidden border-2 border-transparent bg-gradient-to-br from-indigo-50 to-purple-50 shadow-lg">
            <Image
              src={value}
              alt="Uploaded image"
              fill
              className="object-contain p-2"
            />
            {/* Overlay with gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
          </div>
          
          {/* Action buttons */}
          <div className="absolute top-3 right-3 flex space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1 group-hover:translate-y-0">
            {!disabled && onRemove && (
              <button
                type="button"
                onClick={handleRemove}
                className="p-2.5 bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-xl shadow-lg hover:shadow-xl hover:from-red-600 hover:to-rose-600 transition-all duration-200 hover:scale-110 active:scale-95"
                aria-label="Remove image"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Image info badge */}
          <div className="absolute bottom-3 left-3 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full shadow-lg">
            <span className="text-xs font-medium text-gray-700 flex items-center gap-1">
              <Camera className="w-3 h-3" />
              Uploaded Image
            </span>
          </div>
        </div>
      ) : (
        <div
          onClick={() => !disabled && fileInputRef.current?.click()}
          className={`
            relative w-full h-72 border-2 border-dashed rounded-2xl
            flex flex-col items-center justify-center
            ${!disabled 
              ? 'cursor-pointer border-indigo-300 bg-gradient-to-br from-indigo-50 to-purple-50 hover:from-indigo-100 hover:to-purple-100 hover:border-indigo-400 hover:shadow-lg' 
              : 'opacity-50 cursor-not-allowed border-gray-200 bg-gray-50'
            }
            transition-all duration-300 group
          `}
        >
          {uploading ? (
            <div className="flex flex-col items-center">
              <div className="relative">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-indigo-200 border-t-indigo-600"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Camera className="w-6 h-6 text-indigo-600" />
                </div>
              </div>
              <p className="text-indigo-600 font-medium mt-4">Uploading...</p>
              <p className="text-xs text-gray-500 mt-1">Please wait</p>
            </div>
          ) : (
            <>
              <div className="relative">
                <div className="p-5 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Upload className="w-10 h-10 text-indigo-600" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
              </div>
              
              <div className="text-center">
                <p className="text-lg font-semibold text-gray-800 mb-1 flex items-center gap-2">
                  <span>Drop your image here</span>
                  <span className="text-xs px-2 py-1 bg-indigo-100 text-indigo-700 rounded-full">or click</span>
                </p>
                <p className="text-sm text-gray-500 mb-3">PNG, JPG, GIF, WEBP up to 5MB</p>
                <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                  <span>✓ Recommended size: 1200x1200</span>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        disabled={disabled || uploading}
        className="hidden"
      />

      {error && (
        <div className="p-3 bg-gradient-to-r from-red-50 to-rose-50 border-l-4 border-red-500 rounded-r-lg animate-shake">
          <p className="text-sm text-red-600 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
            {error}
          </p>
        </div>
      )}
    </div>
  )
}