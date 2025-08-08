'use client'

import { useState, useEffect } from 'react'
import { AuthFlow } from '@/components/auth-flow'
import { MainApp } from '@/components/main-app'

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    // Check if user is already authenticated
    const savedUser = localStorage.getItem('vesbini_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
      setIsAuthenticated(true)
    }
  }, [])

  const handleAuthSuccess = (userData: any) => {
    setUser(userData)
    setIsAuthenticated(true)
    localStorage.setItem('vesbini_user', JSON.stringify(userData))
  }

  if (!isAuthenticated) {
    return <AuthFlow onAuthSuccess={handleAuthSuccess} />
  }

  return <MainApp user={user} />
}
