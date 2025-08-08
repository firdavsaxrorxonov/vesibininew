'use client'

import { useState } from 'react'
import { Search, Settings, Bell, Plus, Heart } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'

interface CatalogPageProps {
  language: string
  onAddToCart: (product: any) => void
  onAddToWishlist: (product: any) => void
  wishlist: any[]
  onSearch: (query: string) => void
  onSettingsClick: () => void
}

export function CatalogPage({ 
  language, 
  onAddToCart, 
  onAddToWishlist, 
  wishlist,
  onSearch,
  onSettingsClick
}: CatalogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('new')
  const [searchQuery, setSearchQuery] = useState('')

  const categories = [
    { id: 'new', label: language === 'uz' ? 'Yangi' : 'Новое' },
    { id: 'girls-1-6', label: language === 'uz' ? 'Qizlar 1-6 yosh' : 'Девочки 1-6 лет' },
    { id: 'girls-7-10', label: language === 'uz' ? 'Qizlar 7-10 yosh' : 'Девочки 7-10 лет' },
    { id: 'boys-1-6', label: language === 'uz' ? 'O\'g\'il bolalar 1-6 yosh' : 'Мальчики 1-6 лет' },
    { id: 'boys-7-10', label: language === 'uz' ? 'O\'g\'il bolalar 7-10 yosh' : 'Мальчики 7-10 лет' }
  ]

  const products = [
    {
      id: '1',
      name: language === 'uz' ? 'Ko\'ylak' : 'Платье',
      image: '/diverse-children-playing.png',
      price: '69,000 UZS',
      ageGroup: '1-2.5 y.o.',
      category: 'girls-1-6',
      isNew: true
    },
    {
      id: '2',
      name: language === 'uz' ? 'Sport kostyumi' : 'Спортивный костюм',
      image: '/children-tracksuit.png',
      price: '85,000 UZS',
      ageGroup: '3-6 y.o.',
      category: 'boys-1-6',
      isNew: true
    },
    {
      id: '3',
      name: language === 'uz' ? 'Futbolka' : 'Футболка',
      image: '/children-t-shirt.png',
      price: '45,000 UZS',
      ageGroup: '7-10 y.o.',
      category: 'girls-7-10',
      isNew: false
    },
    {
      id: '4',
      name: language === 'uz' ? 'Uyqu kiyimi' : 'Пижама',
      image: '/children-pajamas.png',
      price: '55,000 UZS',
      ageGroup: '1-6 y.o.',
      category: 'boys-1-6',
      isNew: false
    }
  ]

  const filteredProducts = products.filter(product => {
    if (selectedCategory === 'new') return product.isNew
    return product.category === selectedCategory
  })

  const isInWishlist = (productId: string) => {
    return wishlist.some(item => item.id === productId)
  }

  const handleSearch = () => {
    if (searchQuery.trim()) {
      onSearch(searchQuery)
    }
  }

  return (
    <div className="pb-20 min-h-screen">
      {/* Header */}
      <div className="sticky top-0 bg-gray-800 border-b border-gray-700 p-4 z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="text-2xl font-bold text-blue-400">Vesbini</div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage(language === 'uz' ? 'ru' : 'uz')}
              className="text-gray-300"
            >
              {language === 'uz' ? 'RU' : 'UZ'}
            </Button>
            <Button variant="ghost" size="sm" className="text-gray-300">
              <Bell size={20} />
            </Button>
            <Button variant="ghost" size="sm" onClick={onSettingsClick} className="text-gray-300">
              <Settings size={20} />
            </Button>
          </div>
        </div>
        
        {/* Search Bar */}
        <div className="flex space-x-2">
          <div className="flex-1 relative">
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === 'uz' ? 'Qidirish...' : 'Поиск...'}
              className="bg-gray-700 border-gray-600 text-white pl-10"
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
          </div>
          <Button onClick={handleSearch} className="bg-blue-600 hover:bg-blue-700">
            <Search size={16} />
          </Button>
        </div>
      </div>

      {/* Category Filters */}
      <div className="p-4">
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
              className={`whitespace-nowrap ${
                selectedCategory === category.id 
                  ? 'bg-blue-600 hover:bg-blue-700' 
                  : 'border-gray-600 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {category.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="px-4 pb-4">
        <div className="grid grid-cols-2 gap-4">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="bg-gray-800 border-gray-700">
              <CardContent className="p-3">
                <div className="relative mb-3">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-40 object-cover rounded-lg"
                  />
                  {product.isNew && (
                    <Badge className="absolute top-2 left-2 bg-green-600">
                      {language === 'uz' ? 'Yangi' : 'Новое'}
                    </Badge>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onAddToWishlist(product)}
                    className={`absolute top-2 right-2 p-1 ${
                      isInWishlist(product.id) ? 'text-red-500' : 'text-gray-400'
                    }`}
                  >
                    <Heart size={16} fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
                  </Button>
                </div>
                
                <h3 className="font-medium text-white mb-1">{product.name}</h3>
                <p className="text-sm text-gray-400 mb-2">
                  {product.ageGroup} — {product.price}
                </p>
                
                <Button
                  onClick={() => onAddToCart(product)}
                  size="sm"
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  <Plus size={16} className="mr-1" />
                  {language === 'uz' ? 'Savatga' : 'В корзину'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
