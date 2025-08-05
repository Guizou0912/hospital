'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useAuth } from '@/hooks/use-auth'
import { Heart, User, Stethoscope, Building } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await login(email, password)
      if (result.success) {
        // Redirect based on user role
        const user = result.user
        if (user.role === 'ADMIN') {
          router.push('/admin/dashboard')
        } else if (user.role === 'DOCTOR') {
          router.push('/doctor/dashboard')
        } else if (user.role === 'STAFF') {
          router.push('/staff/dashboard')
        } else {
          router.push('/patient/dashboard')
        }
      } else {
        setError(result.error || 'Login failed')
      }
    } catch (err) {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Heart className="h-12 w-12 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">MediCare HMS</h1>
          <p className="text-gray-600 mt-2">Hospital Management System</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Sign In</CardTitle>
            <CardDescription>
              Enter your credentials to access your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="Enter your email"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Enter your password"
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full" 
                disabled={loading}
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Don't have an account?{' '}
                <Link href="/register" className="text-blue-600 hover:underline">
                  Sign up
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 mb-4">Portal Access</p>
          <div className="grid grid-cols-2 gap-4">
            <Link href="/login" className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
              <User className="h-6 w-6 text-blue-600 mx-auto mb-2" />
              <p className="text-sm font-medium">Patient Portal</p>
            </Link>
            <Link href="/login" className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
              <Stethoscope className="h-6 w-6 text-green-600 mx-auto mb-2" />
              <p className="text-sm font-medium">Doctor Portal</p>
            </Link>
            <Link href="/login" className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
              <Building className="h-6 w-6 text-purple-600 mx-auto mb-2" />
              <p className="text-sm font-medium">Staff Portal</p>
            </Link>
            <Link href="/login" className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
              <Heart className="h-6 w-6 text-red-600 mx-auto mb-2" />
              <p className="text-sm font-medium">Admin Portal</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}