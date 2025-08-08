'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface AuthFlowProps {
  onAuthSuccess: (userData: any) => void
}

export function AuthFlow({ onAuthSuccess }: AuthFlowProps) {
  const [step, setStep] = useState<'register' | 'verify'>('register')
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    country: '',
    region: ''
  })
  const [verificationCode, setVerificationCode] = useState('')

  const countries = [
    'Uzbekistan',
    'Kazakhstan', 
    'Kyrgyzstan',
    'Tajikistan',
    'Russia'
  ]

  const uzbekistanRegions = [
    'Tashkent',
    'Samarkand',
    'Bukhara',
    'Andijan',
    'Fergana',
    'Namangan',
    'Kashkadarya',
    'Surkhandarya',
    'Jizzakh',
    'Syrdarya',
    'Navoi',
    'Khorezm',
    'Karakalpakstan'
  ]

  const handleRegister = () => {
    if (formData.fullName && formData.phoneNumber && formData.country && formData.region) {
      // Simulate SMS sending
      setStep('verify')
    }
  }

  const handleVerify = () => {
    if (verificationCode === '1234') { // Mock verification
      onAuthSuccess(formData)
    } else {
      alert('Incorrect verification code. Try 1234')
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-gray-800 border-gray-700">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-white">
            {step === 'register' ? 'Registration' : 'Verification'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {step === 'register' ? (
            <>
              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-gray-200">Full Name</Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  className="bg-gray-700 border-gray-600 text-white"
                  placeholder="Enter your full name"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="phoneNumber" className="text-gray-200">Phone Number</Label>
                <Input
                  id="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
                  className="bg-gray-700 border-gray-600 text-white"
                  placeholder="+998 XX XXX XX XX"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-gray-200">Country</Label>
                <Select onValueChange={(value) => setFormData({...formData, country: value, region: ''})}>
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    {countries.map((country) => (
                      <SelectItem key={country} value={country} className="text-white">
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-gray-200">Region</Label>
                {formData.country === 'Uzbekistan' ? (
                  <Select onValueChange={(value) => setFormData({...formData, region: value})}>
                    <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                      <SelectValue placeholder="Select region" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-700 border-gray-600">
                      {uzbekistanRegions.map((region) => (
                        <SelectItem key={region} value={region} className="text-white">
                          {region}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <Input
                    value={formData.region}
                    onChange={(e) => setFormData({...formData, region: e.target.value})}
                    className="bg-gray-700 border-gray-600 text-white"
                    placeholder="Enter your region"
                  />
                )}
              </div>

              <Button onClick={handleRegister} className="w-full bg-blue-600 hover:bg-blue-700">
                Register
              </Button>
            </>
          ) : (
            <>
              <div className="text-center text-gray-300 mb-4">
                We sent a verification code to {formData.phoneNumber}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="code" className="text-gray-200">Verification Code</Label>
                <Input
                  id="code"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                  className="bg-gray-700 border-gray-600 text-white text-center text-2xl"
                  placeholder="1234"
                  maxLength={4}
                />
              </div>

              <Button onClick={handleVerify} className="w-full bg-green-600 hover:bg-green-700">
                Verify
              </Button>
              
              <Button 
                variant="ghost" 
                onClick={() => setStep('register')} 
                className="w-full text-gray-400 hover:text-white"
              >
                Back to Registration
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
