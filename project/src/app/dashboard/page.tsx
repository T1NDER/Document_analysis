"use client"

import React from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import DashboardLayout from '@/components/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  FileText, 
  CheckCircle, 
  AlertTriangle, 
  GitCompare,
  TrendingUp,
  Clock
} from 'lucide-react'

// Моковые данные для дашборда
const mockStats = {
  totalDocuments: 1247,
  validatedDocuments: 892,
  pendingDocuments: 234,
  failedDocuments: 121,
  comparisonsThisMonth: 456,
  anomaliesDetected: 23
}

const mockRecentDocuments = [
  { id: '1', title: 'Счет-фактура №1234', type: 'financial', status: 'validated', date: '2026-04-13' },
  { id: '2', title: 'Договор поставки', type: 'legal', status: 'pending', date: '2026-04-12' },
  { id: '3', title: 'Акт выполненных работ', type: 'financial', status: 'failed', date: '2026-04-12' },
  { id: '4', title: 'Медицинская справка', type: 'medical', status: 'validated', date: '2026-04-11' },
  { id: '5', title: 'Резюме - Иванов А.А.', type: 'hr', status: 'review', date: '2026-04-11' },
]

const mockAlerts = [
  { id: '1', message: 'Обнаружена аномалия в счете №1234', severity: 'error', date: '2026-04-13' },
  { id: '2', message: 'Несоответствие в договоре поставки', severity: 'warning', date: '2026-04-12' },
  { id: '3', message: 'Требуется ручная проверка акта №567', severity: 'info', date: '2026-04-12' },
]

const getDocTypeLabel = (type: string) => {
  const labels: Record<string, string> = {
    financial: 'Финансовый',
    legal: 'Юридический',
    hr: 'Кадровый',
    medical: 'Медицинский',
    technical: 'Технический',
  }
  return labels[type] || type
}

const getDocTypeColor = (type: string) => {
  const colors: Record<string, string> = {
    financial: 'bg-blue-100 text-blue-800',
    legal: 'bg-purple-100 text-purple-800',
    hr: 'bg-green-100 text-green-800',
    medical: 'bg-red-100 text-red-800',
    technical: 'bg-yellow-100 text-yellow-800',
  }
  return colors[type] || 'bg-gray-100 text-gray-800'
}

const getStatusLabel = (status: string) => {
  const labels: Record<string, string> = {
    validated: 'Проверен',
    pending: 'В обработке',
    failed: 'Ошибка',
    review: 'На проверке',
  }
  return labels[status] || status
}

const getStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    validated: 'success',
    pending: 'secondary',
    failed: 'destructive',
    review: 'warning',
  }
  return colors[status] as any
}

const getSeverityColor = (severity: string) => {
  const colors: Record<string, string> = {
    error: 'destructive',
    warning: 'warning',
    info: 'secondary',
  }
  return colors[severity] as any
}

export default function DashboardPage() {
  const { user } = useAuth()
  const router = useRouter()

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Заголовок */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Добро пожаловать, {user?.name}!</h1>
          <p className="text-gray-600 mt-1">Обзор состояния документов и системы валидации</p>
        </div>

        {/* Статистика */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Всего документов</CardTitle>
              <FileText className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockStats.totalDocuments}</div>
              <p className="text-xs text-muted-foreground">
                +12 за последнюю неделю
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Проверено</CardTitle>
              <CheckCircle className="w-4 h-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{mockStats.validatedDocuments}</div>
              <p className="text-xs text-muted-foreground">
                {Math.round(mockStats.validatedDocuments / mockStats.totalDocuments * 100)}% от общего числа
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">В обработке</CardTitle>
              <Clock className="w-4 h-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{mockStats.pendingDocuments}</div>
              <p className="text-xs text-muted-foreground">
                Ожидают проверки
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Ошибки</CardTitle>
              <AlertTriangle className="w-4 h-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{mockStats.failedDocuments}</div>
              <p className="text-xs text-muted-foreground">
                Требуют внимания
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Основной контент - 2 колонки */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Последние документы */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Последние документы
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockRecentDocuments.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-3 rounded-lg border hover:bg-gray-50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-md bg-blue-50 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">{doc.title}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className={getDocTypeColor(doc.type)}>
                            {getDocTypeLabel(doc.type)}
                          </Badge>
                          <span className="text-xs text-gray-500">{doc.date}</span>
                        </div>
                      </div>
                    </div>
                    <Badge variant={getStatusColor(doc.status)}>
                      {getStatusLabel(doc.status)}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Оповещения */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-500" />
                Оповещения
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockAlerts.map((alert) => (
                  <div key={alert.id} className="p-3 rounded-lg border bg-gray-50">
                    <div className="flex items-center justify-between mb-1">
                      <Badge variant={getSeverityColor(alert.severity)} className="text-xs">
                        {alert.severity === 'error' ? 'Ошибка' : alert.severity === 'warning' ? 'Предупреждение' : 'Инфо'}
                      </Badge>
                      <span className="text-xs text-gray-500">{alert.date}</span>
                    </div>
                    <p className="text-sm">{alert.message}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Дополнительные метрики */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GitCompare className="w-5 h-5" />
                Сравнения документов
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{mockStats.comparisonsThisMonth}</div>
              <p className="text-sm text-gray-600 mt-2">сравнений в этом месяце</p>
              <div className="mt-4 flex items-center text-green-600 text-sm">
                <TrendingUp className="w-4 h-4 mr-1" />
                +15% к прошлому месяцу
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                Обнаруженные аномалии
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600">{mockStats.anomaliesDetected}</div>
              <p className="text-sm text-gray-600 mt-2">аномалий за все время</p>
              <div className="mt-4 flex items-center text-red-600 text-sm">
                <TrendingUp className="w-4 h-4 mr-1" />
                Требуют проверки
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
