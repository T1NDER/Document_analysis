"use client"

import React from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { 
  FileText, 
  Upload, 
  CheckSquare, 
  GitCompare, 
  BarChart3, 
  AlertTriangle,
  Download,
  LogOut,
  Home,
  Settings
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const navigation = [
  { name: 'Главная', href: '/dashboard', icon: Home },
  { name: 'Загрузка документов', href: '/upload', icon: Upload },
  { name: 'Валидация', href: '/validation', icon: CheckSquare },
  { name: 'Сравнение', href: '/comparison', icon: GitCompare },
  { name: 'Аналитика', href: '/analytics', icon: BarChart3 },
  { name: 'Качество', href: '/quality', icon: AlertTriangle },
  { name: 'Экспорт', href: '/export', icon: Download },
]

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuth()

  React.useEffect(() => {
    if (!user) {
      router.push('/login')
    }
  }, [user, router])

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Загрузка...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Боковая панель */}
      <div className="fixed inset-y-0 left-0 w-64 bg-white border-r border-gray-200">
        <div className="flex flex-col h-full">
          {/* Логотип */}
          <div className="flex items-center h-16 px-6 border-b border-gray-200">
            <FileText className="w-8 h-8 text-blue-600" />
            <span className="ml-2 text-lg font-bold text-gray-900">DocValidator</span>
          </div>

          {/* Навигация */}
          <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <item.icon className={`w-5 h-5 mr-3 ${isActive ? 'text-blue-700' : 'text-gray-400'}`} />
                  {item.name}
                </Link>
              )
            })}
          </nav>

          {/* Пользователь */}
          <div className="px-4 py-4 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-700">{user.name}</p>
                <p className="text-xs text-gray-500">{user.email}</p>
              </div>
              <Button variant="ghost" size="icon" onClick={logout}>
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Основной контент */}
      <div className="ml-64">
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
