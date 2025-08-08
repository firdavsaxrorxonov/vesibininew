'use client'

import { useState, useEffect } from 'react'
import { ArrowLeft, Plus, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'

interface SearchPageProps {
  query: string
  onAddToCart: (product: any) => void
  onAddToWishlist: (product: any) => void
  wishlist: any[]
  language: string
  onBack: () => void
}

export function SearchPage({ 
  query, 
  onAddToCart, 
  onAddToWishlist, 
  wishlist, 
  language, 
  onBack 
}: SearchPageProps) {
  const [searchQuery, setSearchQuery] = useState(query)
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', label: language === 'uz' ? 'Barchasi' : 'Все' },
    { id: 'tracksuit', label: language === 'uz' ? 'Sport kostyumi' : 'Спортивный костюм' },
    { id: 'sweater', label: language === 'uz' ? 'Sviter' : 'Свитер' },
    { id: 'dress', label: language === 'uz' ? 'Ko\'ylak' : 'Платье' },
    { id: 'tshirt', label: language === 'uz' ? 'Futbolka' : 'Футболка' },
    { id: 'pajamas', label: language === 'uz' ? 'Uyqu kiyimi' : 'Пижама' }
  ]

  const allProducts = [
    {
      id: '1',
      name: language === 'uz' ? 'Ko\'ylak' : 'Платье',
      image: '/diverse-children-playing.png',
      price: '69,000 UZS',
      ageGroup: '1-2.5 y.o.',
      category: 'dress',
      isNew: true,
      code: 'DR001'
    },
    {
      id: '2',
      name: language === 'uz' ? 'Sport kostyumi' : 'Спортивный костюм',
      image: '/children-tracksuit.png',
      price: '85,000 UZS',
      ageGroup: '3-6 y.o.',
      category: 'tracksuit',
      isNew: true,
      code: 'TR001'
    },
    {
      id: '3',
      name: language === 'uz' ? 'Futbolka' : 'Футболка',
      image: '/children-t-shirt.png',
      price: '45,000 UZS',
      ageGroup: '7-10 y.o.',
      category: 'tshirt',
      isNew: false,
      code: 'TS001'
    },
    {
      id: '4',
      name: language === 'uz' ? 'Uyqu kiyimi' : 'Пижама',
      image: '/children-pajamas.png',
      price: '55,000 UZS',
      ageGroup: '1-6 y.o.',
      category: 'pajamas',
      isNew: false,
      code: 'PJ001'
    },
    {
      id: '5',
      name: language === 'uz' ? 'Sviter' : 'Свитер',
      image: '/colorful-children-sweater.png',
      price: '75,000 UZS',
      ageGroup: '2-8 y.o.',
      category: 'sweater',
      isNew: true,
      code: 'SW001'
    }
  ]

  const filteredProducts = allProducts.filter(product => {
    const matchesSearch = searchQuery === '' || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.code.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  // Sort to show new arrivals first
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (a.isNew && !b.isNew) return -1
    if (!a.isNew && b.isNew) return 1
    return 0
  })

  const isInWishlist = (productId: string) => {
    return wishlist.some(item => item.id === productId)
  }

  return (
    <div className="pb-20 min-h-screen">
      {/* Header */}
      <div className="sticky top-0 bg-gray-800 border-b border-gray-700 p-4 z-10">
        <div className="flex items-center space-x-3 mb-4">
          <Button variant="ghost" size="sm" onClick={onBack} className="text-gray-300">
            <ArrowLeft size={20} />
          </Button>
          <h1 className="text-xl font-bold text-white">
            {language === 'uz' ? 'Qidiruv' : 'Поиск'}
          </h1>
        </div>
        
        <Input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={language === 'uz' ? 'Mahsulot nomi yoki kodi...' : 'Название товара или код...'}
          className="bg-gray-700 border-gray-600 text-white"
        />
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

      {/* Search Results */}
      <div className="px-4 pb-4">
        {sortedProducts.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-lg font-medium text-white mb-2">
              {language === 'uz' ? 'Hech narsa topilmadi' : 'Ничего не найдено'}
            </h3>
            <p className="text-gray-400">
              {language === 'uz' 
                ? 'Boshqa kalit so\'zlar bilan qidiring' 
                : 'Попробуйте другие ключевые слова'
              }
            </p>
          </div>
        ) : (
          <>
            <div className="mb-4">
              <p className="text-gray-400">
                {language === 'uz' 
                  ? `${sortedProducts.length} ta mahsulot topildi`
                  : `Найдено ${sortedProducts.length} товаров`
                }
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {sortedProducts.map((product) => (
                <Card key={product.id} className="bg-gray-800 border-gray-700">
                  <CardContent className="p-3">
                    <div className="relative mb-3">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-full h-40 object-cover rounded-lg"
                      />
                      {product.isNew && (
                        <div className="absolute top-2 left-2 bg-green-600 text-white text-xs px-2 py-1 rounded">
                          {language === 'uz' ? 'Yangi' : 'Новое'}
                        </div>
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
                    <p className="text-xs text-gray-500 mb-1">#{product.code}</p>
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
          </>
        )}
      </div>
    </div>
  )
}
