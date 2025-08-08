'use client'

import { useState } from 'react'
import { User, Package, Gift, MessageSquare, MapPin, Edit, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface ProfilePageProps {
  user: any
  language: string
}

export function ProfilePage({ user, language }: ProfilePageProps) {
  const [editData, setEditData] = useState({
    fullName: user?.fullName || '',
    phoneNumber: user?.phoneNumber || '',
    address: ''
  })

  const menuItems = [
    {
      id: 'orders',
      icon: Package,
      label: language === 'uz' ? 'Mening buyurtmalarim' : 'Мои заказы',
      action: () => alert(language === 'uz' ? 'Buyurtmalar sahifasi' : 'Страница заказов')
    },
    {
      id: 'bonuses',
      icon: Gift,
      label: language === 'uz' ? 'Mening bonuslarim' : 'Мои бонусы',
      action: () => alert(language === 'uz' ? 'Bonuslar: 15,000 UZS' : 'Бонусы: 15,000 UZS')
    },
    {
      id: 'feedback',
      icon: MessageSquare,
      label: language === 'uz' ? 'Fikr va takliflar' : 'Отзывы и предложения',
      action: () => alert(language === 'uz' ? 'Admin bot bilan bog\'lanish' : 'Связь с админ ботом')
    },
    {
      id: 'address',
      icon: MapPin,
      label: language === 'uz' ? 'Bizning manzil' : 'Наш адрес',
      action: () => alert(language === 'uz' ? 'Yandex Maps ochilmoqda...' : 'Открывается Yandex Maps...')
    }
  ]

  const handleSaveProfile = () => {
    // Save profile logic
    alert(language === 'uz' ? 'Profil yangilandi' : 'Профиль обновлен')
  }

  return (
    <div className="pb-20 min-h-screen">
      <div className="sticky top-0 bg-gray-800 border-b border-gray-700 p-4 z-10">
        <h1 className="text-xl font-bold text-white">
          {language === 'uz' ? 'Profil' : 'Профиль'}
        </h1>
      </div>

      <div className="p-4 space-y-4">
        {/* Profile Header */}
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="pt-6">
            <div className="flex items-center space-x-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src="/diverse-user-avatars.png" />
                <AvatarFallback className="bg-blue-600 text-white text-xl">
                  {user?.fullName?.charAt(0) || 'U'}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-white">{user?.fullName}</h2>
                <p className="text-gray-400">{user?.phoneNumber}</p>
                <p className="text-sm text-gray-500">{user?.country}, {user?.region}</p>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-gray-400">
                    <Edit size={16} />
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-gray-800 border-gray-700">
                  <DialogHeader>
                    <DialogTitle className="text-white">
                      {language === 'uz' ? 'Profilni tahrirlash' : 'Редактировать профиль'}
                    </DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-gray-200">
                        {language === 'uz' ? 'To\'liq ism' : 'Полное имя'}
                      </Label>
                      <Input
                        value={editData.fullName}
                        onChange={(e) => setEditData({...editData, fullName: e.target.value})}
                        className="bg-gray-700 border-gray-600 text-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-gray-200">
                        {language === 'uz' ? 'Telefon raqami' : 'Номер телефона'}
                      </Label>
                      <Input
                        value={editData.phoneNumber}
                        onChange={(e) => setEditData({...editData, phoneNumber: e.target.value})}
                        className="bg-gray-700 border-gray-600 text-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-gray-200">
                        {language === 'uz' ? 'Manzil' : 'Адрес'}
                      </Label>
                      <Input
                        value={editData.address}
                        onChange={(e) => setEditData({...editData, address: e.target.value})}
                        className="bg-gray-700 border-gray-600 text-white"
                        placeholder={language === 'uz' ? 'Manzilingizni kiriting' : 'Введите ваш адрес'}
                      />
                    </div>
                    <Button onClick={handleSaveProfile} className="w-full bg-blue-600 hover:bg-blue-700">
                      {language === 'uz' ? 'Saqlash' : 'Сохранить'}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>

        {/* Menu Items */}
        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <Card key={item.id} className="bg-gray-800 border-gray-700">
                <CardContent className="p-0">
                  <Button
                    variant="ghost"
                    onClick={item.action}
                    className="w-full justify-between p-4 h-auto text-left hover:bg-gray-700"
                  >
                    <div className="flex items-center space-x-3">
                      <Icon size={20} className="text-gray-400" />
                      <span className="text-white">{item.label}</span>
                    </div>
                    <ChevronRight size={16} className="text-gray-400" />
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-400 mb-1">12</div>
              <div className="text-sm text-gray-400">
                {language === 'uz' ? 'Buyurtmalar' : 'Заказов'}
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-400 mb-1">15,000</div>
              <div className="text-sm text-gray-400">
                {language === 'uz' ? 'Bonuslar (UZS)' : 'Бонусы (UZS)'}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Logout Button */}
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <Button
              variant="destructive"
              onClick={() => {
                localStorage.removeItem('vesbini_user')
                window.location.reload()
              }}
              className="w-full"
            >
              {language === 'uz' ? 'Chiqish' : 'Выйти'}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
