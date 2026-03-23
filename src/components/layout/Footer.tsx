'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  Mail,
  Phone,
  MapPin,
  ShoppingBag,
  Heart,
  ShoppingCart,
  ArrowUp,
  CreditCard,
  Shield,
  Truck,
  Clock,
  Sparkles,
  Star,
} from 'lucide-react'
import type { SocialMediaLink } from '@/types/social-media'

const iconMap: { [key: string]: any } = {
  facebook: Facebook,
  instagram: Instagram,
  twitter: Twitter,
  linkedin: Linkedin,
  youtube: Youtube,
}

export default function Footer() {
  const [socialLinks, setSocialLinks] = useState<SocialMediaLink[]>([])

  useEffect(() => {
    // Fetch social media links
    fetch('/api/social-media?active_only=true')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setSocialLinks(data.data.links || [])
        }
      })
      .catch((error) => console.error('Error fetching social links:', error))
  }, [])

  const footerSections = [
    {
      title: 'Shop',
      links: [
        { label: 'All Products', href: '/products' },
        { label: 'Featured', href: '/products?featured=true' },
        { label: 'Categories', href: '/categories' },
        { label: 'New Arrivals', href: '/products?sort=newest' },
      ],
    },
    {
      title: 'Customer Service',
      links: [
        { label: 'Contact Us', href: '/contact' },
        { label: 'Shipping Info', href: '/shipping' },
        { label: 'Returns', href: '/policies/returns' },
        { label: 'FAQ', href: '/faq' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Careers', href: '/careers' },
        { label: 'Press', href: '/press' },
        { label: 'Blog', href: '/blog' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '/policies/privacy' },
        { label: 'Terms of Service', href: '/policies/terms' },
        { label: 'Cookie Policy', href: '/policies/cookies' },
        { label: 'Accessibility', href: '/accessibility' },
      ],
    },
  ]

  const features = [
    { icon: Truck, text: 'Free Shipping', subtext: 'On orders over $50' },
    { icon: Shield, text: 'Secure Payment', subtext: '100% protected' },
    { icon: Clock, text: '24/7 Support', subtext: 'Always here to help' },
    { icon: Star, text: 'Best Prices', subtext: 'Price match guarantee' },
  ]

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse animation-delay-2000"></div>
      </div>

      {/* Features Bar */}
      <div className="relative border-b border-slate-700/50 bg-slate-800/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {features.map((feature, idx) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.text}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3 group"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg blur opacity-50 group-hover:opacity-75 transition-opacity"></div>
                    <div className="relative bg-slate-800 p-2.5 rounded-lg border border-slate-700">
                      <Icon className="h-5 w-5 text-indigo-400" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-white">{feature.text}</p>
                    <p className="text-xs text-slate-400">{feature.subtext}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center space-x-2 mb-6 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl blur opacity-70 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative bg-slate-800 p-2.5 rounded-xl border border-slate-700">
                  <ShoppingCart className="h-7 w-7 text-indigo-400" />
                </div>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Smart Cart
              </span>
            </Link>
            
            <p className="text-slate-400 mb-6 leading-relaxed">
              Your intelligent shopping destination for quality products and exceptional service. 
              Experience smart shopping with personalized recommendations and exclusive deals.
            </p>

            {/* Contact Info */}
            <div className="space-y-4">
              <a
                href="mailto:support@smartcart.com"
                className="flex items-center text-slate-300 hover:text-indigo-400 transition-colors group"
              >
                <div className="relative mr-3">
                  <div className="absolute inset-0 bg-indigo-600 rounded-lg blur opacity-0 group-hover:opacity-50 transition-opacity"></div>
                  <div className="relative bg-slate-800 p-2 rounded-lg border border-slate-700">
                    <Mail className="h-4 w-4 text-indigo-400" />
                  </div>
                </div>
                <span className="text-sm">support@smartcart.com</span>
              </a>
              
              <a
                href="tel:+1234567890"
                className="flex items-center text-slate-300 hover:text-indigo-400 transition-colors group"
              >
                <div className="relative mr-3">
                  <div className="absolute inset-0 bg-indigo-600 rounded-lg blur opacity-0 group-hover:opacity-50 transition-opacity"></div>
                  <div className="relative bg-slate-800 p-2 rounded-lg border border-slate-700">
                    <Phone className="h-4 w-4 text-indigo-400" />
                  </div>
                </div>
                <span className="text-sm">+1 (234) 567-890</span>
              </a>
              
              <div className="flex items-start text-slate-300 group">
                <div className="relative mr-3">
                  <div className="absolute inset-0 bg-indigo-600 rounded-lg blur opacity-0 group-hover:opacity-50 transition-opacity"></div>
                  <div className="relative bg-slate-800 p-2 rounded-lg border border-slate-700">
                    <MapPin className="h-4 w-4 text-indigo-400" />
                  </div>
                </div>
                <span className="text-sm">123 Commerce Street, Suite 456<br />New York, NY 10001</span>
              </div>
            </div>

            {/* Trust Badge */}
            <div className="mt-6 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-yellow-500" />
              <span className="text-xs text-slate-400">Trusted by 10,000+ customers</span>
            </div>
          </div>

          {/* Links Sections */}
          <div className="lg:col-span-5 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerSections.map((section, idx) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-white font-semibold mb-4 text-lg relative inline-block">
                  {section.title}
                  <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></span>
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-slate-400 hover:text-indigo-400 transition-all text-sm inline-block hover:translate-x-1 duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Newsletter Section */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 backdrop-blur-sm rounded-2xl p-6 border border-slate-700"
            >
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="h-5 w-5 text-indigo-400" />
                <h3 className="text-lg font-semibold text-white">Smart Updates</h3>
              </div>
              <p className="text-sm text-slate-400 mb-4">
                Get intelligent deals and personalized recommendations
              </p>
              
              <div className="space-y-3">
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-white placeholder-slate-500"
                  />
                </div>
                <button className="w-full px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2">
                  <ShoppingCart className="h-4 w-4" />
                  Subscribe to Smart Cart
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="mt-4 flex items-center justify-center gap-4 text-xs text-slate-500">
                <span>🔒 No spam</span>
                <span>•</span>
                <span>📧 Unsubscribe anytime</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="flex items-center text-sm text-slate-400">
              <span>© {new Date().getFullYear()} Smart Cart.</span>
              <Heart className="h-3.5 w-3.5 mx-1.5 text-pink-500 fill-current animate-pulse" />
              <span>All rights reserved.</span>
            </div>

            {/* Social Links */}
            {socialLinks.length > 0 && (
              <div className="flex items-center gap-3">
                <span className="text-sm text-slate-500">Connect:</span>
                <div className="flex gap-2">
                  {socialLinks.map((link) => {
                    const IconComponent = iconMap[link.icon.toLowerCase()] || ShoppingBag
                    return (
                      <motion.a
                        key={link.id}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className="relative group"
                        title={link.platform}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg blur opacity-0 group-hover:opacity-70 transition-opacity"></div>
                        <div className="relative w-10 h-10 bg-slate-800 group-hover:bg-slate-700 rounded-lg flex items-center justify-center transition-all duration-300 border border-slate-700">
                          <IconComponent className="h-5 w-5 text-slate-400 group-hover:text-white transition-colors" />
                        </div>
                      </motion.a>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Payment Methods */}
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-500">We accept:</span>
              <div className="flex gap-2">
                {[
                  { name: 'Visa', icon: '💳' },
                  { name: 'Mastercard', icon: '💳' },
                  { name: 'PayPal', icon: '📱' },
                  { name: 'Apple Pay', icon: '🍎' },
                  { name: 'Google Pay', icon: 'G' },
                ].map((method) => (
                  <div
                    key={method.name}
                    className="w-9 h-6 bg-slate-800 rounded-lg flex items-center justify-center text-xs font-semibold text-slate-400 border border-slate-700"
                    title={method.name}
                  >
                    {method.icon}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Additional Brand Message */}
          <div className="mt-4 text-center text-xs text-slate-600">
            <p>Smart Cart - Making online shopping smarter, faster, and better.</p>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-lg flex items-center justify-center text-white hover:shadow-xl transition-all duration-300 z-50 group"
        aria-label="Scroll to top"
      >
        <ArrowUp className="h-5 w-5 group-hover:scale-110 transition-transform" />
      </motion.button>
    </footer>
  )
}