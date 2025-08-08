'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'

interface QRCodePageProps {
  language: string
}

export function QRCodePage({ language }: QRCodePageProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="flex flex-col items-center justify-center min-h-screen pb-20 px-4">
      <div className="text-center space-y-6">
        {/* Logo */}
        <div className="text-3xl font-bold text-blue-400 mb-8">Vesbini</div>
        
        {/* QR Code */}
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger asChild>
            <Button variant="ghost" className="p-0">
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <img
                  src="/cashback-qr-code.png"
                  alt="QR Code"
                  className="w-48 h-48"
                />
              </div>
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-gray-800 border-gray-700 max-w-sm">
            <div className="flex justify-center p-4">
              <div className="bg-white p-8 rounded-2xl">
                <img
                  src="/enlarged-cashback-qr-code.png"
                  alt="QR Code Enlarged"
                  className="w-64 h-64"
                />
              </div>
            </div>
          </DialogContent>
        </Dialog>
        
        {/* Instructions */}
        <div className="max-w-sm mx-auto">
          <p className="text-gray-300 text-lg leading-relaxed">
            {language === 'uz' 
              ? 'Ushbu QR kodni kassirga ko\'rsating va 2% cashback oling'
              : 'Покажите этот QR код кассиру и получите 2% кэшбэк'
            }
          </p>
        </div>
        
        {/* Additional Info */}
        <div className="bg-gray-800 rounded-lg p-4 max-w-sm mx-auto">
          <div className="text-sm text-gray-400 space-y-2">
            <div className="flex justify-between">
              <span>{language === 'uz' ? 'Cashback:' : 'Кэшбэк:'}</span>
              <span className="text-green-400">2%</span>
            </div>
            <div className="flex justify-between">
              <span>{language === 'uz' ? 'Holat:' : 'Статус:'}</span>
              <span className="text-blue-400">{language === 'uz' ? 'Faol' : 'Активен'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
