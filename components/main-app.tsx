'use client'

import { useState } from 'react'
import { BottomNavigation } from '@/components/bottom-navigation'
import { CatalogPage } from '@/components/catalog-page'
import { QRCodePage } from '@/components/qr-code-page'
import { ProfilePage } from '@/components/profile-page'
import { WishlistPage } from '@/components/wishlist-page'
import { CartPage } from '@/components/cart-page'
import { SearchPage } from '@/components/search-page'
import { SettingsPage } from '@/components/settings-page'

interface MainAppProps {
  user: any
}

export function MainApp({ user }: MainAppProps) {
  const [currentPage, setCurrentPage] = useState('catalog')
  const [language, setLanguage] = useState('uz')
  const [cart, setCart] = useState<any[]>([])
  const [wishlist, setWishlist] = useState<any[]>([])
  const [searchQuery, setSearchQuery] = useState('')

  const addToCart = (product: any) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId))
  }

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    setCart(prev => prev.map(item => 
      item.id === productId ? { ...item, quantity } : item
    ))
  }

  const addToWishlist = (product: any) => {
    setWishlist(prev => {
      const exists = prev.find(item => item.id === product.id)
      if (exists) {
        return prev.filter(item => item.id !== product.id)
      }
      return [...prev, product]
    })
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'catalog':
        return (
          <CatalogPage 
            language={language}
            onAddToCart={addToCart}
            onAddToWishlist={addToWishlist}
            wishlist={wishlist}
            onSearch={(query) => {
              setSearchQuery(query)
              setCurrentPage('search')
            }}
            onSettingsClick={() => setCurrentPage('settings')}
          />
        )
      case 'qr':
        return <QRCodePage language={language} />
      case 'profile':
        return <ProfilePage user={user} language={language} />
      case 'wishlist':
        return (
          <WishlistPage 
            wishlist={wishlist}
            onAddToCart={addToCart}
            onRemoveFromWishlist={addToWishlist}
            language={language}
          />
        )
      case 'cart':
        return (
          <CartPage 
            cart={cart}
            onUpdateQuantity={updateCartQuantity}
            onRemoveFromCart={removeFromCart}
            language={language}
          />
        )
      case 'search':
        return (
          <SearchPage 
            query={searchQuery}
            onAddToCart={addToCart}
            onAddToWishlist={addToWishlist}
            wishlist={wishlist}
            language={language}
            onBack={() => setCurrentPage('catalog')}
          />
        )
      case 'settings':
        return (
          <SettingsPage 
            language={language}
            onLanguageChange={setLanguage}
            onBack={() => setCurrentPage('catalog')}
          />
        )
      default:
        return <CatalogPage language={language} onAddToCart={addToCart} onAddToWishlist={addToWishlist} wishlist={wishlist} onSearch={() => {}} onSettingsClick={() => setCurrentPage('settings')} />
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {renderCurrentPage()}
      <BottomNavigation 
        currentPage={currentPage} 
        onPageChange={setCurrentPage}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlist.length}
        language={language}
      />
    </div>
  )
}
