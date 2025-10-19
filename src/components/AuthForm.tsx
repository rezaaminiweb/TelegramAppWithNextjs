'use client'

import { useState } from 'react'

export function AuthForm() {
  const [isLoading] = useState(false)
  const [error] = useState<string | null>(null)

  const handleRetry = () => {
    window.location.reload()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
        <div className="text-blue-500 text-6xl mb-4">🔐</div>
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Authentication Required</h1>
        <p className="text-gray-600 mb-6">
          Please authenticate with your Telegram account to continue.
        </p>
        
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800 text-sm">{error}</p>
          </div>
        )}
        
        <button
          onClick={handleRetry}
          disabled={isLoading}
          className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Authenticating...
            </>
          ) : (
            'Retry Authentication'
          )}
        </button>
        
        <div className="mt-6 text-sm text-gray-500">
          <p>Make sure you&apos;re opening this app from within Telegram</p>
        </div>
      </div>
    </div>
  )
}
