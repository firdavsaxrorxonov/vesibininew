'use client'

import { useState } from 'react'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

interface CartPageProps {
  cart: any[]
  onUpdateQuantity: (productId: string, quantity: number) => void
  onRemoveFromCart: (productId: string) => void
  language: string
}

export function CartPage({ cart, onUpdateQuantity, onRemoveFromCart, language }: CartPageProps) {
  const [deliveryMethod, setDeliveryMethod] = useState('courier')
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [region, setRegion] = useState('')
  const [notes, setNotes] = useState('')

  const deliveryFee = deliveryMethod === 'courier' ? 20000 : 0
  const subtotal = cart.reduce((sum, item) => sum + (parseInt(item.price.replace(/[^\d]/g, '')) * item.quantity), 0)
  const total = subtotal + deliveryFee
  const cashback = paymentMethod === 'card' ? Math.floor(total * 0.02) : 0

  const handlePlaceOrder = () => {
    if (cart.length === 0) return
    
    const orderData = {
      items: cart,
      delivery: deliveryMethod,
      payment: paymentMethod,
      region,
      notes,
      total,
      cashback
    }
    
    alert(language === 'uz' 
      ? `Buyurtma qabul qilindi! Cashback: ${cashback} UZS` 
      : `Заказ принят! Кэшбэк: ${cashback} UZS`
    )
  }

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen pb-20 px-4">
        <div className="text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-xl font-semibold mb-2">
            {language === 'uz' ? 'Savatcha bo\'sh' : 'Корзина пуста'}
          </h2>
          <p className="text-gray-400">
            {language === 'uz' 
              ? 'Katalogdan mahsulotlarni tanlang' 
              : 'Выберите товары из каталога'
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
          {language === 'uz' ? 'Savatcha' : 'Корзина'}
        </h1>
      </div>

      <div className="p-4 space-y-4">
        {/* Cart Items */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">
              {language === 'uz' ? 'Mahsulotlar' : 'Товары'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded"
                />
                <div className="flex-1">
                  <h3 className="font-medium text-white">{item.name}</h3>
                  <p className="text-sm text-gray-400">{item.price}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                    className="h-8 w-8 p-0 border-gray-600"
                  >
                    <Minus size={14} />
                  </Button>
                  <span className="text-white w-8 text-center">{item.quantity}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    className="h-8 w-8 p-0 border-gray-600"
                  >
                    <Plus size={14} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onRemoveFromCart(item.id)}
                    className="h-8 w-8 p-0 text-red-400 hover:text-red-300"
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Delivery Options */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">
              {language === 'uz' ? 'Yetkazib berish' : 'Доставка'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={deliveryMethod} onValueChange={setDeliveryMethod}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="courier" id="courier" />
                <Label htmlFor="courier" className="text-gray-200">
                  {language === 'uz' ? 'Kuryer/Post (+20,000 UZS)' : 'Курьер/Почта (+20,000 UZS)'}
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="pickup" id="pickup" />
                <Label htmlFor="pickup" className="text-gray-200">
                  {language === 'uz' ? 'Olib ketish (bepul)' : 'Самовывоз (бесплатно)'}
                </Label>
              </div>
            </RadioGroup>
            
            <div className="mt-4">
              <Label className="text-gray-200">
                {language === 'uz' ? 'Hudud' : 'Регион'}
              </Label>
              <Input
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="bg-gray-700 border-gray-600 text-white mt-1"
                placeholder={language === 'uz' ? 'Hududni kiriting' : 'Введите регион'}
              />
            </div>
          </CardContent>
        </Card>

        {/* Payment Options */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">
              {language === 'uz' ? 'To\'lov usuli' : 'Способ оплаты'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="card" id="card" />
                <Label htmlFor="card" className="text-gray-200">
                  {language === 'uz' ? 'Karta (Payme/Click) - 2% cashback' : 'Карта (Payme/Click) - 2% кэшбэк'}
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="cash" id="cash" />
                <Label htmlFor="cash" className="text-gray-200">
                  {language === 'uz' ? 'Naqd pul' : 'Наличные'}
                </Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Notes */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">
              {language === 'uz' ? 'Izohlar' : 'Примечания'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="bg-gray-700 border-gray-600 text-white"
              placeholder={language === 'uz' ? 'Qo\'shimcha izohlar...' : 'Дополнительные примечания...'}
              rows={3}
            />
          </CardContent>
        </Card>

        {/* Order Summary */}
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <div className="flex justify-between text-gray-300">
                <span>{language === 'uz' ? 'Mahsulotlar:' : 'Товары:'}</span>
                <span>{subtotal.toLocaleString()} UZS</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>{language === 'uz' ? 'Yetkazib berish:' : 'Доставка:'}</span>
                <span>{deliveryFee.toLocaleString()} UZS</span>
              </div>
              {cashback > 0 && (
                <div className="flex justify-between text-green-400">
                  <span>Cashback (2%):</span>
                  <span>+{cashback.toLocaleString()} UZS</span>
                </div>
              )}
              <div className="border-t border-gray-600 pt-2">
                <div className="flex justify-between text-white font-semibold text-lg">
                  <span>{language === 'uz' ? 'Jami:' : 'Итого:'}</span>
                  <span>{total.toLocaleString()} UZS</span>
                </div>
              </div>
            </div>
            
            <Button 
              onClick={handlePlaceOrder}
              className="w-full mt-4 bg-green-600 hover:bg-green-700"
            >
              {language === 'uz' ? 'Buyurtma qilish' : 'Оформить заказ'}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
