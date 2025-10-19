'use client'

import { useEffect, useState } from 'react'
import { TelegramWebApp } from '@/types/telegram'
import { UserProfile } from '@/components/UserProfile'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { AuthForm } from '@/components/AuthForm'

declare global {
  interface Window {
    Telegram?: {
      WebApp: TelegramWebApp
    }
  }
}

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState<{
    id: number
    telegramId: string
    username?: string
    firstName: string
    lastName?: string
    languageCode?: string
    isPremium: boolean
    createdAt: string
    updatedAt: string
    stats: {
      totalMessages: number
      activeSessions: number
    }
    recentMessages: Array<{
      id: number
      text?: string
      messageType: string
      isFromBot: boolean
      createdAt: string
    }>
  } | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const initTelegramWebApp = async () => {
      try {
        // Check if we're running in Telegram Web App
        if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
          const tg = window.Telegram.WebApp
          
          // Initialize the app
          tg.ready()
          tg.expand()
          
          // Get init data
          const initData = tg.initData
          
          if (initData) {
            // Authenticate with our backend
            const response = await fetch('/api/auth/telegram', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ initData }),
            })
            
            if (response.ok) {
              const data = await response.json()
              setUser(data.user)
              setIsAuthenticated(true)
              
              // Store token for future requests
              localStorage.setItem('auth_token', data.token)
            } else {
              setError('Authentication failed')
            }
          } else {
            setError('No Telegram init data available')
          }
        } else {
          // Not running in Telegram Web App
          setError('This app must be opened from Telegram')
        }
      } catch (err) {
        console.error('Initialization error:', err)
        setError('Failed to initialize app')
      } finally {
        setIsLoading(false)
      }
    }

    initTelegramWebApp()
  }, [])

  if (isLoading) {
    return <LoadingSpinner />
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Access Error</h1>
          <p className="text-gray-600 mb-6">{error}</p>
          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              To use this app, please open it from within Telegram by clicking the &quot;Open Web App&quot; button in our bot.
            </p>
          </div>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <AuthForm />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            🤖 Telegram App
          </h1>
          <p className="text-gray-600">
            Welcome to your personalized Telegram experience
          </p>
        </header>
        
        {user && <UserProfile user={user} />}
      </div>
    </div>
  )
}
