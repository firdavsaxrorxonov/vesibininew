'use client'

import { ArrowLeft, Globe, Palette, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'

interface SettingsPageProps {
  language: string
  onLanguageChange: (language: string) => void
  onBack: () => void
}

export function SettingsPage({ language, onLanguageChange, onBack }: SettingsPageProps) {
  const handleSupportClick = () => {
    alert(language === 'uz' 
      ? 'Admin bot bilan bog\'lanish...' 
      : 'Связь с админ ботом...'
    )
  }

  return (
    <div className="pb-20 min-h-screen">
      {/* Header */}
      <div className="sticky top-0 bg-gray-800 border-b border-gray-700 p-4 z-10">
        <div className="flex items-center space-x-3">
          <Button variant="ghost" size="sm" onClick={onBack} className="text-gray-300">
            <ArrowLeft size={20} />
          </Button>
          <h1 className="text-xl font-bold text-white">
            {language === 'uz' ? 'Sozlamalar' : 'Настройки'}
          </h1>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Language Settings */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-white">
              <Globe size={20} />
              <span>{language === 'uz' ? 'Til' : 'Язык'}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={language} onValueChange={onLanguageChange}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="uz" id="uzbek" />
                <Label htmlFor="uzbek" className="text-gray-200">O'zbek tili</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="ru" id="russian" />
                <Label htmlFor="russian" className="text-gray-200">Русский язык</Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Theme Settings */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-white">
              <Palette size={20} />
              <span>{language === 'uz' ? 'Mavzu' : 'Тема'}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <span className="text-gray-200">
                {language === 'uz' ? 'Qorong\'u rejim' : 'Темный режим'}
              </span>
              <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
                {language === 'uz' ? 'Faol' : 'Активен'}
              </div>
            </div>
            <p className="text-sm text-gray-400 mt-2">
              {language === 'uz' 
                ? 'Hozircha faqat qorong\'u rejim mavjud' 
                : 'Пока доступен только темный режим'
              }
            </p>
          </CardContent>
        </Card>

        {/* Support */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-white">
              <MessageCircle size={20} />
              <span>{language === 'uz' ? 'Yordam' : 'Поддержка'}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Button
              onClick={handleSupportClick}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              {language === 'uz' ? 'Admin bilan bog\'lanish' : 'Связаться с админом'}
            </Button>
            <p className="text-sm text-gray-400 mt-2 text-center">
              {language === 'uz' 
                ? 'Telegram orqali yordam olish' 
                : 'Получить помощь через Telegram'
              }
            </p>
          </CardContent>
        </Card>

        {/* App Info */}
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="pt-6">
            <div className="text-center space-y-2">
              <div className="text-2xl font-bold text-blue-400">Vesbini</div>
              <p className="text-sm text-gray-400">
                {language === 'uz' ? 'Versiya 1.0.0' : 'Версия 1.0.0'}
              </p>
              <p className="text-xs text-gray-500">
                {language === 'uz' 
                  ? 'Bolalar kiyimlari onlayn do\'koni' 
                  : 'Интернет-магазин детской одежды'
                }
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
