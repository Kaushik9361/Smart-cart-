'use client'

import { useState, useEffect } from 'react'
import Button from './Button'
import Input from './Input'
import { Lock, Shield, Key, LogOut } from 'lucide-react'

interface AdminAuthProps {
  children: React.ReactNode
}

const ADMIN_PASSWORD = 'admin123' // In production, use environment variables and proper authentication
const AUTH_KEY = 'admin_authenticated'
const AUTH_EXPIRY = 'admin_auth_expiry'
const SESSION_DURATION = 60 * 60 * 1000 // 1 hour in milliseconds

export function AdminAuth({ children }: AdminAuthProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if user is already authenticated
    const checkAuth = () => {
      const authenticated = localStorage.getItem(AUTH_KEY)
      const expiry = localStorage.getItem(AUTH_EXPIRY)

      if (authenticated === 'true' && expiry) {
        const expiryTime = parseInt(expiry, 10)
        if (Date.now() < expiryTime) {
          setIsAuthenticated(true)
        } else {
          // Session expired
          localStorage.removeItem(AUTH_KEY)
          localStorage.removeItem(AUTH_EXPIRY)
        }
      }
      setIsLoading(false)
    }

    checkAuth()
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (password === ADMIN_PASSWORD) {
      const expiryTime = Date.now() + SESSION_DURATION
      localStorage.setItem(AUTH_KEY, 'true')
      localStorage.setItem(AUTH_EXPIRY, expiryTime.toString())
      setIsAuthenticated(true)
      setPassword('')
    } else {
      setError('Incorrect password. Please try again.')
      setPassword('')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem(AUTH_KEY)
    localStorage.removeItem(AUTH_EXPIRY)
    setIsAuthenticated(false)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-gray-700 border-t-indigo-500 rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <Shield className="h-6 w-6 text-indigo-500" />
          </div>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        {/* Main Card */}
        <div className="relative bg-white/10 backdrop-blur-xl p-8 rounded-2xl shadow-2xl max-w-md w-full border border-white/20">
          {/* Decorative header */}
          <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-3 rounded-full shadow-lg shadow-indigo-500/50">
              <Lock className="h-6 w-6 text-white" />
            </div>
          </div>

          <div className="mt-6 text-center">
            <h1 className="text-3xl font-bold text-white mb-2">Admin Portal</h1>
            <p className="text-indigo-200 text-sm">
              Secure access restricted to authorized personnel only
            </p>
          </div>

          <div className="mt-8">
            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-indigo-200">
                  Authentication Key
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Key className="h-5 w-5 text-indigo-300" />
                  </div>
                  <Input
                    type="password"
                    placeholder="Enter admin password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    error={error}
                    autoFocus
                    className="pl-10 bg-white/10 border-white/20 text-white placeholder-indigo-300 focus:border-indigo-400 focus:ring-indigo-400"
                  />
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                fullWidth
                disabled={!password}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white border-0 shadow-lg shadow-indigo-500/30 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-200"
              >
                Access Dashboard
              </Button>
            </form>
          </div>

          {/* Demo credentials card */}
          <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="flex items-center space-x-2 text-indigo-200 mb-2">
              <Shield className="h-4 w-4" />
              <span className="text-sm font-medium">Demo Access</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-indigo-300">Password:</span>
                <code className="bg-indigo-900/50 px-3 py-1 rounded-lg text-indigo-200 font-mono text-sm border border-indigo-700/50">
                  admin123
                </code>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center space-x-2">
            <div className="h-1.5 w-1.5 rounded-full bg-indigo-400"></div>
            <p className="text-xs text-indigo-300">
              Session expires after 1 hour of inactivity
            </p>
            <div className="h-1.5 w-1.5 rounded-full bg-indigo-400"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      {children}
      {/* Elegant logout button */}
      <button
        type="button"
        onClick={handleLogout}
        className="fixed bottom-6 right-6 group bg-gradient-to-r from-red-600 to-red-700 text-white px-5 py-2.5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 active:scale-95 flex items-center space-x-2 z-50 border border-red-400/20"
      >
        <LogOut className="h-4 w-4 group-hover:rotate-180 transition-transform duration-300" />
        <span className="text-sm font-medium">Logout</span>
      </button>
    </>
  )
}