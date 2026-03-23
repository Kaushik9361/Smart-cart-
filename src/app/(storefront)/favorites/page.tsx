'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, ShoppingCart, Trash2, ArrowLeft, Sparkles, Star, X } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { useFavorites } from '@/hooks/useFavorites'
import { useCart } from '@/hooks/useCart'
import { useToast } from '@/components/ui/Toast'
import { formatCurrency } from '@/lib/utils'
import { StockBadge } from '@/components/ui/Badge'

export default function FavoritesPage() {
  const { favorites, removeFromFavorites, clearFavorites, isLoading } = useFavorites()
  const { addToCart } = useCart()
  const { addToast } = useToast()
  const [hoveredItem, setHoveredItem] = useState<number | null>(null)

  const handleRemove = (productId: number, productName: string) => {
    removeFromFavorites(productId)
    addToast(`${productName} removed from favorites`, 'info')
  }

  const handleAddToCart = (item: any) => {
    if (item.stock_quantity <= 0) {
      addToast('Product is out of stock', 'error')
      return
    }

    addToCart({
      product_id: item.product_id,
      product_name: item.product_name,
      product_slug: item.product_slug,
      product_image: item.product_image,
      product_sku: item.product_sku,
      quantity: 1,
      unit_price: item.price,
      stock_quantity: item.stock_quantity,
    })

    addToast(`${item.product_name} added to cart!`, 'success')
  }

  const handleClearAll = () => {
    if (confirm('Are you sure you want to clear all favorites?')) {
      clearFavorites()
      addToast('All favorites cleared', 'info')
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <Heart className="h-6 w-6 text-purple-500 animate-pulse" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0A0A0F] overflow-x-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-purple-600/10 rounded-full mix-blend-multiply filter blur-3xl animate-float" />
        <div className="absolute bottom-40 right-10 w-96 h-96 bg-pink-600/10 rounded-full mix-blend-multiply filter blur-3xl animate-float animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full mix-blend-multiply filter blur-3xl animate-float animation-delay-4000" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.03) 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/products"
            className="inline-flex items-center text-purple-400 hover:text-purple-300 mb-4 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Products
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-3 mb-2"
              >
                <div className="relative">
                  <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-red-500 fill-current" />
                  {favorites.length > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
                    >
                      {favorites.length}
                    </motion.span>
                  )}
                </div>
                <div>
                  <h1 className="text-3xl sm:text-4xl font-bold text-white">
                    My Favorites
                  </h1>
                  <p className="text-white/40">
                    {favorites.length === 0
                      ? 'No favorites yet. Start adding products you love!'
                      : `${favorites.length} ${favorites.length === 1 ? 'item' : 'items'} in your wishlist`}
                  </p>
                </div>
              </motion.div>
            </div>

            {favorites.length > 0 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <Button
                  variant="outline"
                  onClick={handleClearAll}
                  leftIcon={<Trash2 className="w-4 h-4" />}
                  className="border-2 border-white/20 text-white hover:bg-white/10 backdrop-blur-sm"
                >
                  Clear All
                </Button>
              </motion.div>
            )}
          </div>
        </div>

        {/* Empty State */}
        {favorites.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <Card className="max-w-md mx-auto p-12 bg-white/5 backdrop-blur-sm border border-white/10">
              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Heart className="w-24 h-24 mx-auto mb-6 text-white/20" />
              </motion.div>
              
              <h2 className="text-2xl font-semibold text-white mb-3">
                Your wishlist is empty
              </h2>
              
              <p className="text-white/40 mb-8">
                Browse our products and add your favorites to keep track of items you love!
              </p>
              
              <Link href="/products">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0 shadow-lg shadow-purple-600/25"
                >
                  Browse Products
                  <Sparkles className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </Card>
          </motion.div>
        ) : (
          /* Favorites Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {favorites.map((item, index) => (
                <motion.div
                  key={item.product_id}
                  initial={{ opacity: 0, scale: 0.8, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: -30 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  layout
                  onHoverStart={() => setHoveredItem(item.product_id)}
                  onHoverEnd={() => setHoveredItem(null)}
                  whileHover={{ y: -8 }}
                  className="group"
                >
                  <Card className="h-full bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-500 overflow-hidden">
                    {/* Remove Button */}
                    <motion.button
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ 
                        opacity: hoveredItem === item.product_id ? 1 : 0,
                        scale: hoveredItem === item.product_id ? 1 : 0.8
                      }}
                      onClick={() => handleRemove(item.product_id, item.product_name)}
                      className="absolute top-3 right-3 z-20 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-red-500/20 hover:text-red-400 border border-white/20 transition-all duration-300"
                      aria-label="Remove from favorites"
                    >
                      <X className="w-4 h-4" />
                    </motion.button>

                    {/* Product Image */}
                    <Link href={`/products/${item.product_slug}`}>
                      <div className="relative aspect-square bg-gradient-to-br from-purple-900/20 to-pink-900/20 overflow-hidden">
                        <Image
                          src={item.product_image || '/placeholder.png'}
                          alt={item.product_name}
                          fill
                          className="object-contain p-4 group-hover:scale-110 transition-transform duration-700"
                        />
                        
                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        
                        {/* Badges */}
                        <div className="absolute top-3 left-3 flex gap-2">
                          <StockBadge quantity={item.stock_quantity} />
                          {item.compare_at_price && item.compare_at_price > item.price && (
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="bg-gradient-to-r from-red-600 to-pink-600 text-white px-2 py-1 rounded-full text-xs font-semibold shadow-lg"
                            >
                              -{Math.round((1 - item.price / item.compare_at_price) * 100)}%
                            </motion.span>
                          )}
                        </div>

                        {/* Rating Badge */}
                        <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1 border border-white/10">
                          <Star className="h-3 w-3 text-yellow-500 fill-current" />
                          <span className="text-white">4.8</span>
                          <span className="text-white/40">(128)</span>
                        </div>
                      </div>
                    </Link>

                    {/* Product Info */}
                    <div className="p-5">
                      <Link href={`/products/${item.product_slug}`}>
                        <h3 className="font-semibold text-white mb-2 line-clamp-2 hover:text-purple-400 transition-colors">
                          {item.product_name}
                        </h3>
                      </Link>

                      {item.product_sku && (
                        <p className="text-xs text-white/30 mb-3">SKU: {item.product_sku}</p>
                      )}

                      <div className="flex items-baseline justify-between mb-4">
                        <div>
                          <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                            {formatCurrency(item.price)}
                          </span>
                          {item.compare_at_price && item.compare_at_price > item.price && (
                            <span className="text-sm text-white/30 line-through ml-2">
                              {formatCurrency(item.compare_at_price)}
                            </span>
                          )}
                        </div>
                        
                        {/* Stock Status */}
                        {item.stock_quantity > 0 && item.stock_quantity < 10 && (
                          <span className="text-xs text-orange-400 bg-orange-400/10 px-2 py-1 rounded-full">
                            Only {item.stock_quantity} left
                          </span>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="space-y-2">
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Button
                            size="sm"
                            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0 shadow-lg shadow-purple-600/25"
                            onClick={() => handleAddToCart(item)}
                            disabled={item.stock_quantity <= 0}
                            leftIcon={<ShoppingCart className="w-4 h-4" />}
                          >
                            Add to Cart
                          </Button>
                        </motion.div>
                        
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Button
                            size="sm"
                            variant="outline"
                            className="w-full border-2 border-white/20 text-white hover:bg-white/10"
                            onClick={() => handleRemove(item.product_id, item.product_name)}
                            leftIcon={<Heart className="w-4 h-4 fill-current" />}
                          >
                            Remove
                          </Button>
                        </motion.div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Bottom Stats */}
        {favorites.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-12 text-center"
          >
            <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm px-6 py-3 rounded-full border border-white/10">
              <Heart className="h-4 w-4 text-red-400 fill-current" />
              <span className="text-white/60">
                You have <span className="text-white font-semibold">{favorites.length}</span> favorite items waiting for you
              </span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Global Styles */}
      <style jsx global>{`
        @keyframes float {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        
        .animate-float {
          animation: float 7s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  )
}