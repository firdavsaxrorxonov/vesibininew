'use client'

import { useState } from 'react'
import { Heart, Plus, Minus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

interface WishlistPageProps {
  wishlist: any[]
  onAddToCart: (product: any) => void
  onRemoveFromWishlist: (product: any) => void
  language: string
}

export function WishlistPage({ wishlist, onAddToCart, onRemoveFromWishlist, language }: WishlistPageProps) {
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [quantity, setQuantity] = useState(1)

  const handleAddToCart = () => {
    if (selectedProduct) {
      for (let i = 0; i < quantity; i++) {
        onAddToCart(selectedProduct)
      }
      setSelectedProduct(null)
      setQuantity(1)
    }
  }

  if (wishlist.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen pb-20 px-4">
        <div className="text-center">
          <Heart size={64} className="text-gray-600 mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">
            {language === 'uz' ? 'Sevimlilar ro\'yxati bo\'sh' : 'Список избранного пуст'}
          </h2>
          <p className="text-gray-400">
            {language === 'uz' 
              ? 'Yoqgan mahsulotlaringizni saqlang' 
              : 'Сохраняйте понравившиеся товары'
            }
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="pb-20 min-h-screen">
      <div className="sticky top-0 bg-gray-800 border-b border-gray-700 p-4 z-10">
        <h1 className="text-xl font-bold text-white">
          {language === 'uz' ? 'Sevimlilar' : 'Избранное'}
        </h1>
      </div>

      <div className="p-4">
        <div className="grid grid-cols-2 gap-4">
          {wishlist.map((product) => (
            <Card key={product.id} className="bg-gray-800 border-gray-700">
              <CardContent className="p-3">
                <div className="relative mb-3">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-40 object-cover rounded-lg"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onRemoveFromWishlist(product)}
                    className="absolute top-2 right-2 p-1 text-red-500"
                  >
                    <Heart size={16} fill="currentColor" />
                  </Button>
                </div>
                
                <h3 className="font-medium text-white mb-1">{product.name}</h3>
                <p className="text-sm text-gray-400 mb-3">
                  {product.ageGroup} — {product.price}
                </p>
                
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      onClick={() => {
                        setSelectedProduct(product)
                        setQuantity(1)
                      }}
                      size="sm"
                      className="w-full bg-blue-600 hover:bg-blue-700"
                    >
                      <Plus size={16} className="mr-1" />
                      {language === 'uz' ? 'Savatga' : 'В корзину'}
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-gray-800 border-gray-700">
                    <DialogHeader>
                      <DialogTitle className="text-white">{selectedProduct?.name}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <img
                        src={selectedProduct?.image || "/placeholder.svg"}
                        alt={selectedProduct?.name}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                      
                      <div className="space-y-2">
                        <p className="text-gray-300">
                          <span className="font-medium">{language === 'uz' ? 'Narx:' : 'Цена:'}</span> {selectedProduct?.price}
                        </p>
                        <p className="text-gray-300">
                          <span className="font-medium">{language === 'uz' ? 'Yosh:' : 'Возраст:'}</span> {selectedProduct?.ageGroup}
                        </p>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">{language === 'uz' ? 'Miqdor:' : 'Количество:'}</span>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            className="h-8 w-8 p-0 border-gray-600"
                          >
                            <Minus size={14} />
                          </Button>
                          <span className="text-white w-8 text-center">{quantity}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setQuantity(quantity + 1)}
                            className="h-8 w-8 p-0 border-gray-600"
                          >
                            <Plus size={14} />
                          </Button>
                        </div>
                      </div>
                      
                      <Button
                        onClick={handleAddToCart}
                        className="w-full bg-green-600 hover:bg-green-700"
                      >
                        {language === 'uz' ? 'Savatga qo\'shish' : 'Добавить в корзину'}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
