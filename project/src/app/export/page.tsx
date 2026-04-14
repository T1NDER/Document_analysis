"use client"

import React, { useState } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Download,
  Send,
  FileText,
  Database,
  ExternalLink,
  CheckCircle,
  Loader2,
  Settings,
  FileSpreadsheet
} from 'lucide-react'

// Моковые настройки интеграций
const mockIntegrations = [
  { id: '1', name: '1С:ERP', type: 'erp', status: 'connected', lastSync: '2026-04-13 14:30' },
  { id: '2', name: 'Bitrix24 CRM', type: 'crm', status: 'connected', lastSync: '2026-04-13 14:25' },
  { id: '3', name: 'Деловые линии ЭДО', type: 'edo', status: 'not_configured', lastSync: '-' },
  { id: '4', name: 'Directum', type: 'edo', status: 'connected', lastSync: '2026-04-13 14:20' },
]

// Моковые экспорты
const mockExports = [
  {
    id: '1',
    title: 'Выгрузка в 1С:ERP - Счета за март',
    type: 'erp',
    status: 'success',
    documents: 45,
    date: '2026-04-13 14:30',
    size: '2.3 MB'
  },
  {
    id: '2',
    title: 'Акт сверки с ООО "Ромашка"',
    type: 'report',
    status: 'success',
    documents: 12,
    date: '2026-04-13 12:15',
    size: '1.1 MB'
  },
  {
    id: '3',
    title: 'Выгрузка в Bitrix24 - Договоры',
    type: 'crm',
    status: 'processing',
    documents: 23,
    date: '2026-04-13 11:45',
    size: '-'
  },
  {
    id: '4',
    title: 'Отчет по валидации за Q1 2026',
    type: 'report',
    status: 'failed',
    documents: 0,
    date: '2026-04-12 16:30',
    size: '-'
  }
]

export default function ExportPage() {
  const [exportType, setExportType] = useState('erp')
  const [exportFormat, setExportFormat] = useState('json')
  const [isExporting, setIsExporting] = useState(false)
  const [exportFilter, setExportFilter] = useState('')

  const handleExport = () => {
    setIsExporting(true)
    setTimeout(() => {
      setIsExporting(false)
    }, 2000)
  }

  const handleSync = (integrationId: string) => {
    // Имитация синхронизации
    console.log('Syncing integration:', integrationId)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'processing':
        return <Loader2 className="w-5 h-5 text-yellow-500 animate-spin" />
      case 'failed':
        return <ExternalLink className="w-5 h-5 text-red-500" />
      default:
        return null
    }
  }

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      success: 'Успешно',
      processing: 'Обработка',
      failed: 'Ошибка',
      connected: 'Подключено',
      not_configured: 'Не настроено'
    }
    return labels[status] || status
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      success: 'success',
      processing: 'warning',
      failed: 'destructive',
      connected: 'success',
      not_configured: 'secondary'
    }
    return colors[status] as any
  }

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      erp: 'ERP',
      crm: 'CRM',
      edo: 'ЭДО',
      report: 'Отчет'
    }
    return labels[type] || type
  }

  const getIntegrationIcon = (type: string) => {
    switch (type) {
      case 'erp':
        return <Database className="w-6 h-6 text-blue-600" />
      case 'crm':
        return <Send className="w-6 h-6 text-green-600" />
      case 'edo':
        return <FileSpreadsheet className="w-6 h-6 text-purple-600" />
      default:
        return <ExternalLink className="w-6 h-6 text-gray-600" />
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Экспорт данных</h1>
          <p className="text-gray-600 mt-1">Выгрузка верифицированных данных в ERP/CRM и формирование отчетов</p>
        </div>

        <Tabs defaultValue="export" className="space-y-6">
          <TabsList>
            <TabsTrigger value="export">Экспорт</TabsTrigger>
            <TabsTrigger value="integrations">Интеграции</TabsTrigger>
            <TabsTrigger value="history">История экспорта</TabsTrigger>
            <TabsTrigger value="reports">Отчеты</TabsTrigger>
          </TabsList>

          {/* Экспорт */}
          <TabsContent value="export">
            <Card>
              <CardHeader>
                <CardTitle>Выгрузка верифицированных данных</CardTitle>
                <CardDescription>
                  Выберите тип экспорта и формат для выгрузки данных
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="export-type">Тип экспорта</Label>
                      <Select value={exportType} onValueChange={setExportType}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="erp">Выгрузка в ERP</SelectItem>
                          <SelectItem value="crm">Выгрузка в CRM</SelectItem>
                          <SelectItem value="edo">Отправка в ЭДО</SelectItem>
                          <SelectItem value="report">Формирование отчета</SelectItem>
                          <SelectItem value="act">Акт сверки</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="export-format">Формат</Label>
                      <Select value={exportFormat} onValueChange={setExportFormat}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="json">JSON</SelectItem>
                          <SelectItem value="xml">XML</SelectItem>
                          <SelectItem value="csv">CSV</SelectItem>
                          <SelectItem value="xlsx">Excel (XLSX)</SelectItem>
                          <SelectItem value="pdf">PDF</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="export-filter">Фильтр документов</Label>
                    <Input
                      id="export-filter"
                      value={exportFilter}
                      onChange={(e) => setExportFilter(e.target.value)}
                      placeholder="Например: Счета за март 2026"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="border-2 border-blue-200 cursor-pointer hover:border-blue-400 transition-colors p-4">
                      <CardContent className="pt-4 text-center">
                        <Database className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                        <p className="font-medium">1С:ERP</p>
                        <p className="text-sm text-gray-500">Подключено</p>
                      </CardContent>
                    </Card>
                    <Card className="border-2 border-green-200 cursor-pointer hover:border-green-400 transition-colors p-4">
                      <CardContent className="pt-4 text-center">
                        <Send className="w-8 h-8 text-green-600 mx-auto mb-2" />
                        <p className="font-medium">Bitrix24 CRM</p>
                        <p className="text-sm text-gray-500">Подключено</p>
                      </CardContent>
                    </Card>
                    <Card className="border-2 border-purple-200 cursor-pointer hover:border-purple-400 transition-colors p-4">
                      <CardContent className="pt-4 text-center">
                        <FileSpreadsheet className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                        <p className="font-medium">Directum ЭДО</p>
                        <p className="text-sm text-gray-500">Подключено</p>
                      </CardContent>
                    </Card>
                  </div>

                  <Button onClick={handleExport} disabled={isExporting} className="w-full">
                    {isExporting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Экспорт...
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4 mr-2" />
                        Экспортировать данные
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Интеграции */}
          <TabsContent value="integrations">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Настроенные интеграции</span>
                  <Button variant="outline" size="sm" className="flex items-center gap-2">
                    <Settings className="w-4 h-4" />
                    Настроить
                  </Button>
                </CardTitle>
                <CardDescription>
                  Подключения к внешним системам и их статус
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockIntegrations.map((integration) => (
                    <div key={integration.id} className="p-4 rounded-lg border">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                            integration.status === 'connected' ? 'bg-green-100' : 'bg-gray-100'
                          }`}>
                            {getIntegrationIcon(integration.type)}
                          </div>
                          <div>
                            <p className="font-medium">{integration.name}</p>
                            <p className="text-sm text-gray-500">
                              Тип: {getTypeLabel(integration.type)} • Последняя синхронизация: {integration.lastSync}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={getStatusColor(integration.status)}>
                            {getStatusLabel(integration.status)}
                          </Badge>
                          {integration.status === 'connected' && (
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleSync(integration.id)}
                            >
                              Синхронизировать
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* История экспорта */}
          <TabsContent value="history">
            <Card>
              <CardHeader>
                <CardTitle>История экспорта</CardTitle>
                <CardDescription>
                  Журнал всех выполненных экспортов
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockExports.map((exportItem) => (
                    <div key={exportItem.id} className="p-4 rounded-lg border hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          {getStatusIcon(exportItem.status)}
                          <div>
                            <p className="font-medium">{exportItem.title}</p>
                            <p className="text-sm text-gray-500">
                              {exportItem.documents} документов • {exportItem.date}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={getStatusColor(exportItem.status)}>
                            {getStatusLabel(exportItem.status)}
                          </Badge>
                          {exportItem.size !== '-' && (
                            <span className="text-sm text-gray-500">{exportItem.size}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Отчеты */}
          <TabsContent value="reports">
            <Card>
              <CardHeader>
                <CardTitle>Формирование отчетов</CardTitle>
                <CardDescription>
                  Создайте отчеты по верифицированным документам
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      id: '1',
                      title: 'Акт сверки',
                      description: 'Сформировать акт сверки с контрагентом за указанный период',
                      icon: <FileText className="w-6 h-6 text-blue-600" />
                    },
                    {
                      id: '2',
                      title: 'Отчет по валидации',
                      description: 'Статистика ошибок и предупреждений по документам',
                      icon: <CheckCircle className="w-6 h-6 text-green-600" />
                    },
                    {
                      id: '3',
                      title: 'Сводный отчет',
                      description: 'Общий отчет по всем документам и операциям',
                      icon: <FileSpreadsheet className="w-6 h-6 text-purple-600" />
                    },
                    {
                      id: '4',
                      title: 'Отчет по аномалиям',
                      description: 'Выявленные аномалии и подозрительные изменения',
                      icon: <ExternalLink className="w-6 h-6 text-red-600" />
                    }
                  ].map((report) => (
                    <div key={report.id} className="p-4 rounded-lg border hover:bg-gray-50 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                            {report.icon}
                          </div>
                          <div>
                            <p className="font-medium">{report.title}</p>
                            <p className="text-sm text-gray-600">{report.description}</p>
                          </div>
                        </div>
                        <Button variant="outline">Сформировать</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
