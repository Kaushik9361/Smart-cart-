'use client'

import { Suspense, useEffect, useState } from 'react'
import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '@/components/layout/Navbar'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Select from '@/components/ui/Select'
import Input from '@/components/ui/Input'
import { ProductCardSkeleton } from '@/components/ui/Spinner'
import { ShoppingCart, Search, Filter, Sparkles, Star, X, ChevronDown, Grid3X3 } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { Product, ProductFilter } from '@/types/product'
import { Category } from '@/types/category'
import { useCart } from '@/hooks/useCart'
import { useDebounce } from '@/hooks/useDebounce'
import { StockBadge } from '@/components/ui/Badge'
import { useToast } from '@/components/ui/Toast'

function ProductsContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null)
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  // Initialize filters from URL params immediately
  const categoryParam = searchParams.get('category')
  const initialCategoryId = categoryParam ? parseInt(categoryParam) : undefined

  const [filters, setFilters] = useState<ProductFilter>({
    category_id: initialCategoryId,
    search: '',
    sort_by: 'created_at',
    sort_order: 'desc',
  })
  const [totalPages, setTotalPages] = useState(1)
  const [currentPage, setCurrentPage] = useState(1)

  const debouncedSearch = useDebounce(filters.search || '', 500)
  const { addToCart } = useCart()
  const { addToast } = useToast()

  // Update filters when URL changes
  useEffect(() => {
    const categoryParam = searchParams.get('category')
    const newCategoryId = categoryParam ? parseInt(categoryParam) : undefined

    setFilters(prev => ({
      ...prev,
      category_id: newCategoryId
    }))
    setCurrentPage(1) // Reset to first page when category changes
  }, [searchParams])

  useEffect(() => {
    fetchCategories()
  }, [])

  useEffect(() => {
    fetchProducts()
  }, [debouncedSearch, filters.category_id, filters.sort_by, filters.sort_order, currentPage])

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/categories')
      const data = await res.json()
      if (data.success) {
        setCategories(data.data || [])
      }
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const fetchProducts = async () => {
    setIsLoading(true)
    try {
      const params = new URLSearchParams()
      if (debouncedSearch) params.append('search', debouncedSearch)
      if (filters.category_id) params.append('category_id', filters.category_id.toString())
      if (filters.sort_by) params.append('sort_by', filters.sort_by)
      if (filters.sort_order) params.append('sort_order', filters.sort_order)
      params.append('page', currentPage.toString())
      params.append('limit', '12')

      const res = await fetch(`/api/products?${params}`)
      const data = await res.json()

      if (data.success) {
        setProducts(data.data.products || [])
        setTotalPages(data.data.pagination?.totalPages || 1)
      }
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddToCart = (product: Product) => {
    if (product.stock_quantity <= 0) {
      addToast('Product is out of stock', 'error')
      return
    }

    addToCart({
      product_id: product.id,
      product_name: product.name,
      product_slug: product.slug,
      product_image: product.primary_image || product.images?.[0]?.image_url,
      product_sku: product.sku,
      quantity: 1,
      unit_price: product.price,
      stock_quantity: product.stock_quantity,
    })

    addToast(`${product.name} added to cart!`, 'success')
  }

  const sortOptions = [
    { value: 'created_at:desc', label: 'Newest First' },
    { value: 'created_at:asc', label: 'Oldest First' },
    { value: 'price:asc', label: 'Price: Low to High' },
    { value: 'price:desc', label: 'Price: High to Low' },
    { value: 'name:asc', label: 'Name: A to Z' },
    { value: 'name:desc', label: 'Name: Z to A' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 overflow-x-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-primary-200/30 rounded-full mix-blend-multiply filter blur-3xl animate-float" />
        <div className="absolute top-40 right-10 w-96 h-96 bg-blue-200/30 rounded-full mix-blend-multiply filter blur-3xl animate-float animation-delay-2000" />
        <div className="absolute bottom-40 left-20 w-96 h-96 bg-purple-200/30 rounded-full mix-blend-multiply filter blur-3xl animate-float animation-delay-4000" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      <Navbar />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header with Gradient */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="p-2 bg-primary-100 rounded-xl"
                >
                  <Sparkles className="h-6 w-6 text-primary-600" />
                </motion.div>
                <h1 className="text-4xl md:text-5xl font-bold">
                  <span className="bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 bg-clip-text text-transparent">
                    All Products
                  </span>
                </h1>
              </div>
              <p className="text-gray-600 text-lg ml-14">
                Browse our complete collection of premium items
              </p>
            </div>

            {/* Product Count */}
            {!isLoading && products.length > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="hidden md:block bg-white shadow-lg px-4 py-2 rounded-full border border-gray-100"
              >
                <span className="text-gray-600">
                  Showing <span className="text-primary-600 font-semibold">{products.length}</span> products
                </span>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Filters Section with Glass Effect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-lg p-6 mb-8"
        >
          {/* Mobile Filter Toggle */}
          <div className="flex md:hidden justify-between items-center mb-4">
            <Button
              variant="outline"
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              leftIcon={<Filter className="h-4 w-4" />}
              className="border-primary-600 text-primary-600 hover:bg-primary-50"
            >
              Filters
            </Button>
            <Select
              options={sortOptions}
              value={`${filters.sort_by}:${filters.sort_order}`}
              onChange={(e) => {
                const [sortBy, sortOrder] = e.target.value.split(':')
                setFilters({
                  ...filters,
                  sort_by: sortBy as any,
                  sort_order: sortOrder as any,
                })
              }}
              className="w-48"
            />
          </div>

          {/* Filter Grid */}
          <div className={`grid grid-cols-1 md:grid-cols-4 gap-4 ${showMobileFilters ? 'block' : 'hidden md:grid'}`}>
            {/* Search */}
            <div className="md:col-span-2">
              <Input
                placeholder="Search products..."
                leftIcon={<Search className="h-5 w-5 text-gray-400" />}
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                className="bg-white border-gray-200 focus:border-primary-500 focus:ring-primary-500"
              />
            </div>

            {/* Category Filter */}
            <Select
              placeholder="All Categories"
              options={[
                { value: '', label: 'All Categories' },
                ...categories.map(cat => ({
                  value: cat.id.toString(),
                  label: cat.name,
                }))
              ]}
              value={filters.category_id?.toString() || ''}
              onChange={(e) => {
                const value = e.target.value
                if (value) {
                  router.push(`${pathname}?category=${value}`)
                } else {
                  router.push(pathname)
                }
              }}
              className="bg-white border-gray-200"
            />

            {/* Sort - Hidden on mobile */}
            <div className="hidden md:block">
              <Select
                options={sortOptions}
                value={`${filters.sort_by}:${filters.sort_order}`}
                onChange={(e) => {
                  const [sortBy, sortOrder] = e.target.value.split(':')
                  setFilters({
                    ...filters,
                    sort_by: sortBy as any,
                    sort_order: sortOrder as any,
                  })
                }}
                className="bg-white border-gray-200"
              />
            </div>
          </div>

          {/* Active Filters */}
          {(filters.search || filters.category_id) && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-200"
            >
              {filters.search && (
                <span className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">
                  <Search className="h-3 w-3" />
                  {filters.search}
                  <button
                    onClick={() => setFilters({ ...filters, search: '' })}
                    className="hover:text-primary-900"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
              {filters.category_id && (
                <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                  <Filter className="h-3 w-3" />
                  {categories.find(c => c.id === filters.category_id)?.name}
                  <button
                    onClick={() => {
                      setFilters({ ...filters, category_id: undefined })
                      router.push(pathname)
                    }}
                    className="hover:text-blue-900"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
            </motion.div>
          )}
        </motion.div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(12)].map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : products.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <Card className="max-w-md mx-auto p-12 bg-white shadow-xl border-0">
              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Search className="w-24 h-24 mx-auto mb-6 text-gray-300" />
              </motion.div>
              
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                No products found
              </h2>
              
              <p className="text-gray-600 mb-8">
                Try adjusting your search or filter to find what you're looking for
              </p>
              
              <Button 
                onClick={() => {
                  setFilters({ search: '', category_id: undefined, sort_by: 'created_at', sort_order: 'desc' })
                  router.push(pathname)
                }}
                className="bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white border-0 shadow-lg shadow-primary-600/25"
              >
                Clear Filters
              </Button>
            </Card>
          </motion.div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <AnimatePresence mode="popLayout">
                {products.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, scale: 0.8, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ delay: index * 0.05, duration: 0.4 }}
                    layout
                    onHoverStart={() => setHoveredProduct(product.id)}
                    onHoverEnd={() => setHoveredProduct(null)}
                    whileHover={{ y: -8 }}
                    className="group"
                  >
                    <Card hover3D noPadding className="h-full bg-white shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
                      <Link href={`/products/${product.slug}`}>
                        <div className="relative overflow-hidden">
                          <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100">
                            <img
                              src={product.primary_image || '/placeholder.svg'}
                              alt={product.name}
                              className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-700"
                            />
                          </div>
                          
                          {/* Overlay Gradient */}
                          <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                          
                          {/* Badges */}
                          <div className="absolute top-3 left-3 flex gap-2">
                            <StockBadge quantity={product.stock_quantity} />
                            {product.compare_at_price && (
                              <motion.span
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-2 py-1 rounded-full text-xs font-semibold shadow-lg"
                              >
                                -{Math.round((1 - product.price / product.compare_at_price) * 100)}%
                              </motion.span>
                            )}
                          </div>

                          {/* Quick View Button */}
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ 
                              opacity: hoveredProduct === product.id ? 1 : 0,
                              y: hoveredProduct === product.id ? 0 : 10
                            }}
                            className="absolute inset-x-4 bottom-4"
                          >
                            <Button 
                              size="sm" 
                              className="w-full bg-white/90 backdrop-blur-sm border border-gray-200 text-primary-600 hover:bg-primary-50 transition-all duration-300 shadow-lg"
                            >
                              Quick View
                            </Button>
                          </motion.div>

                          {/* Rating Badge */}
                          <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-lg">
                            <Star className="h-3 w-3 text-yellow-500 fill-current" />
                            <span className="text-gray-700">4.8</span>
                            <span className="text-gray-400">(128)</span>
                          </div>
                        </div>
                      </Link>

                      <div className="p-5">
                        <Link href={`/products/${product.slug}`}>
                          <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 hover:text-primary-600 transition-colors">
                            {product.name}
                          </h3>
                        </Link>
                        
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                          {product.description}
                        </p>

                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-2xl font-bold text-primary-600">
                              {formatCurrency(product.price)}
                            </span>
                            {product.compare_at_price && (
                              <span className="text-sm text-gray-400 line-through ml-2">
                                {formatCurrency(product.compare_at_price)}
                              </span>
                            )}
                          </div>

                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <Button
                              size="sm"
                              className="bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white border-0 shadow-lg shadow-primary-600/25"
                              leftIcon={<ShoppingCart className="h-4 w-4" />}
                              onClick={() => handleAddToCart(product)}
                              disabled={product.stock_quantity <= 0}
                            >
                              Add
                            </Button>
                          </motion.div>
                        </div>

                        {/* Stock Status */}
                        {product.stock_quantity > 0 && product.stock_quantity < 10 && (
                          <div className="mt-3 text-xs text-orange-600 bg-orange-100 px-2 py-1 rounded-full inline-block">
                            Only {product.stock_quantity} left
                          </div>
                        )}
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-12 flex flex-wrap justify-center gap-2"
              >
                <Button
                  variant="outline"
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="border-primary-600 text-primary-600 hover:bg-primary-50 disabled:opacity-50"
                >
                  Previous
                </Button>
                
                <div className="flex items-center gap-2">
                  {[...Array(totalPages)].map((_, i) => {
                    const pageNum = i + 1
                    // Show first, last, and pages around current
                    if (
                      pageNum === 1 ||
                      pageNum === totalPages ||
                      (pageNum >= currentPage - 1 && pageNum <= currentPage + 1)
                    ) {
                      return (
                        <Button
                          key={i}
                          variant={currentPage === pageNum ? 'primary' : 'ghost'}
                          size="sm"
                          onClick={() => setCurrentPage(pageNum)}
                          className={currentPage === pageNum 
                            ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg shadow-primary-600/25' 
                            : 'text-gray-600 hover:text-primary-600 hover:bg-primary-50'
                          }
                        >
                          {pageNum}
                        </Button>
                      )
                    } else if (
                      pageNum === currentPage - 2 ||
                      pageNum === currentPage + 2
                    ) {
                      return <span key={i} className="text-gray-400">...</span>
                    }
                    return null
                  })}
                </div>

                <Button
                  variant="outline"
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="border-primary-600 text-primary-600 hover:bg-primary-50 disabled:opacity-50"
                >
                  Next
                </Button>
              </motion.div>
            )}
          </>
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

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
          <Navbar />
          <div className="flex items-center justify-center h-screen">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="h-6 w-6 text-primary-500 animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  )
}