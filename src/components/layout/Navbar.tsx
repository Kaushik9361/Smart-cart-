'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { ShoppingCart, Menu, X, Package, Heart } from 'lucide-react'
import { useCart } from '@/hooks/useCart'
import { useFavorites } from '@/hooks/useFavorites'
import { cn } from '@/lib/cn'
import { motion, AnimatePresence } from 'framer-motion'
import { NavItem } from '@/types/nav'
import * as LucideIcons from 'lucide-react'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [navLinks, setNavLinks] = useState<NavItem[]>([])
  const { itemCount } = useCart()
  const { count: favoritesCount } = useFavorites()

  useEffect(() => {
    // Fetch navigation items from API
    fetch('/api/nav?location=header&active_only=true')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          // Filter to only show top-level items (no parent_id)
          const topLevelItems = (data.data || []).filter((item: NavItem) => !item.parent_id)
          setNavLinks(topLevelItems)
        }
      })
      .catch((error) => console.error('Error fetching nav items:', error))
  }, [])

  // Get icon component from lucide-react
  const getIcon = (iconName?: string) => {
    if (!iconName) return null
    const Icon = (LucideIcons as any)[iconName]
    return Icon ? Icon : null
  }

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-lg group-hover:scale-110 transition-transform duration-300">
                <Package className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Smart Cart
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => {
              const Icon = getIcon(link.icon)
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  target={link.target || '_self'}
                  className="relative px-4 py-2 text-gray-700 hover:text-indigo-600 font-medium rounded-lg hover:bg-indigo-50 transition-all duration-200 group"
                >
                  <span className="flex items-center gap-1">
                    {Icon && <Icon className="h-4 w-4" />}
                    {link.label}
                  </span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 group-hover:w-full transition-all duration-300"></span>
                </Link>
              )
            })}
          </div>

          {/* Favorites, Cart & Mobile Menu */}
          <div className="flex items-center space-x-2">
            <Link
              href="/favorites"
              className="relative p-2 text-gray-700 hover:text-red-500 rounded-full hover:bg-red-50 transition-all duration-200 group"
              title="Favorites"
            >
              <Heart className="h-5 w-5 group-hover:scale-110 transition-transform" />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-lg">
                  {favoritesCount}
                </span>
              )}
            </Link>

            <Link
              href="/cart"
              className="relative p-2 text-gray-700 hover:text-indigo-600 rounded-full hover:bg-indigo-50 transition-all duration-200 group"
              title="Shopping Cart"
            >
              <ShoppingCart className="h-5 w-5 group-hover:scale-110 transition-transform" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-lg">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-indigo-600 rounded-lg hover:bg-indigo-50 transition-all duration-200"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t shadow-lg overflow-hidden"
          >
            <div className="px-4 py-2">
              {navLinks.map((link) => {
                const Icon = getIcon(link.icon)
                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    target={link.target || '_self'}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all duration-200"
                  >
                    {Icon && <Icon className="h-5 w-5" />}
                    <span className="font-medium">{link.label}</span>
                  </Link>
                )
              })}

              {/* Favorites & Cart Links */}
              <div className="border-t mt-2 pt-2">
                <Link
                  href="/favorites"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-between px-4 py-3 text-gray-700 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200"
                >
                  <div className="flex items-center gap-3">
                    <Heart className="h-5 w-5" />
                    <span className="font-medium">Favorites</span>
                  </div>
                  {favoritesCount > 0 && (
                    <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {favoritesCount}
                    </span>
                  )}
                </Link>

                <Link
                  href="/cart"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-between px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all duration-200"
                >
                  <div className="flex items-center gap-3">
                    <ShoppingCart className="h-5 w-5" />
                    <span className="font-medium">Shopping Cart</span>
                  </div>
                  {itemCount > 0 && (
                    <span className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {itemCount}
                    </span>
                  )}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}