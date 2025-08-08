'use client'

import { ShoppingBag, QrCode, User, Heart, ShoppingCart } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

interface BottomNavigationProps {
  currentPage: string
  onPageChange: (page: string) => void
  cartCount: number
  wishlistCount: number
  language: string
}

export function BottomNavigation({ 
  currentPage, 
  onPageChange, 
  cartCount, 
  wishlistCount,
  language 
}: BottomNavigationProps) {
  const tabs = [
    {
      id: 'catalog',
      icon: ShoppingBag,
      label: language === 'uz' ? 'Katalog' : 'Каталог',
      badge: null
    },
    {
      id: 'qr',
      icon: QrCode,
      label: 'QR',
      badge: null
    },
    {
      id: 'profile',
      icon: User,
      label: language === 'uz' ? 'Profil' : 'Профиль',
      badge: null
    },
    {
      id: 'wishlist',
      icon: Heart,
      label: language === 'uz' ? 'Sevimlilar' : 'Избранное',
      badge: wishlistCount > 0 ? wishlistCount : null
    },
    {
      id: 'cart',
      icon: ShoppingCart,
      label: language === 'uz' ? 'Savatcha' : 'Корзина',
      badge: cartCount > 0 ? cartCount : null
    }
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700">
      <div className="flex justify-around items-center py-2">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = currentPage === tab.id
          
          return (
            <button
              key={tab.id}
              onClick={() => onPageChange(tab.id)}
              className={`flex flex-col items-center p-2 relative ${
                isActive ? 'text-blue-400' : 'text-gray-400'
              }`}
            >
              <div className="relative">
                <Icon size={24} />
                {tab.badge && (
                  <Badge 
                    variant="destructive" 
                    className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center text-xs p-0"
                  >
                    {tab.badge}
                  </Badge>
                )}
              </div>
              <span className="text-xs mt-1">{tab.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
