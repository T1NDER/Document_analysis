"use client"

import React, { useState } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Info,
  Search,
  Filter,
  RefreshCw
} from 'lucide-react'

// Моковые данные валидаций
const mockValidations = [
  {
    id: '1',
    documentId: 'doc1',
    documentTitle: 'Счет-фактура №1234',
    fieldType: 'date',
    fieldName: 'Дата выставления',
    expectedValue: '2026-04-13',
    actualValue: '2026-04-13',
    isValid: true,
    message: 'Формат даты корректен',
    severity: 'info',
  },
  {
    id: '2',
    documentId: 'doc1',
    documentTitle: 'Счет-фактура №1234',
    fieldType: 'sum',
    fieldName: 'Итого сумма',
    expectedValue: '15000.00',
    actualValue: '15000.00',
    isValid: true,
    message: 'Арифметика верна',
    severity: 'info',
  },
  {
    id: '3',
    documentId: 'doc2',
    documentTitle: 'Договор поставки',
    fieldType: 'inn',
    fieldName: 'ИНН контрагента',
    expectedValue: '7707083893',
    actualValue: '770708389',
    isValid: false,
    message: 'Неверная длина ИНН (должно быть 10 цифр)',
    severity: 'error',
  },
  {
    id: '4',
    documentId: 'doc2',
    documentTitle: 'Договор поставки',
    fieldType: 'phone',
    fieldName: 'Телефон контакта',
    expectedValue: '+7 (999) 123-45-67',
    actualValue: '8-999-123-45-67',
    isValid: false,
    message: 'Неверный формат телефона',
    severity: 'warning',
  },
  {
    id: '5',
    documentId: 'doc3',
    documentTitle: 'Акт выполненных работ',
    fieldType: 'logic',
    fieldName: 'Соответствие полей',
    expectedValue: 'Сумма прописью = Сумма цифрами',
    actualValue: 'Пятнадцать тысяч 00 коп. ≠ 150000.00',
    isValid: false,
    message: 'Расхождение между суммой прописью и цифрами',
    severity: 'error',
  },
  {
    id: '6',
    documentId: 'doc3',
    documentTitle: 'Акт выполненных работ',
    fieldType: 'anomaly',
    fieldName: 'Аномалия суммы',
    expectedValue: 'В пределах 10000-50000',
    actualValue: '150000.00',
    isValid: false,
    message: 'Сумма выходит за пределы типичного диапазона',
    severity: 'warning',
  },
]

// Моковые данные для сверки с реестрами
const mockRegistryChecks = [
  { id: '1', registry: 'ЕГРЮЛ', inn: '7707083893', status: 'found', name: 'ООО "Ромашка"' },
  { id: '2', registry: 'ЕГРЮЛ', inn: '770708389', status: 'not_found', name: '-' },
  { id: '3', registry: 'ФНС', inn: '7707123456', status: 'found', name: 'АО "Василек"' },
]

const getSeverityIcon = (severity: string) => {
  switch (severity) {
    case 'error':
      return <XCircle className="w-5 h-5 text-red-500" />
    case 'warning':
      return <AlertTriangle className="w-5 h-5 text-yellow-500" />
    case 'info':
      return <Info className="w-5 h-5 text-blue-500" />
    default:
      return null
  }
}

const getSeverityColor = (severity: string) => {
  const colors: Record<string, string> = {
    error: 'destructive',
    warning: 'warning',
    info: 'success',
  }
  return colors[severity] as any
}

const getSeverityLabel = (severity: string) => {
  const labels: Record<string, string> = {
    error: 'Ошибка',
    warning: 'Предупреждение',
    info: 'Информация',
  }
  return labels[severity] || severity
}

export default function ValidationPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [validations, setValidations] = useState(mockValidations)

  const filteredValidations = validations.filter((v) => {
    const matchesSearch = 
      v.documentTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.fieldName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.message?.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesFilter = filterStatus === 'all' || 
      (filterStatus === 'valid' && v.isValid) ||
      (filterStatus === 'invalid' && !v.isValid)
    
    return matchesSearch && matchesFilter
  })

  const stats = {
    total: validations.length,
    valid: validations.filter(v => v.isValid).length,
    errors: validations.filter(v => !v.isValid && v.severity === 'error').length,
    warnings: validations.filter(v => !v.isValid && v.severity === 'warning').length,
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Валидация данных</h1>
            <p className="text-gray-600 mt-1">Проверка корректности извлечённых данных</p>
          </div>
          <Button className="flex items-center gap-2">
            <RefreshCw className="w-4 h-4" />
            Запустить валидацию
          </Button>
        </div>

        {/* Статистика */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold">{stats.total}</div>
              <p className="text-sm text-gray-600">Всего проверок</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">{stats.valid}</div>
              <p className="text-sm text-gray-600">Прошло проверку</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-red-600">{stats.errors}</div>
              <p className="text-sm text-gray-600">Ошибок</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-yellow-600">{stats.warnings}</div>
              <p className="text-sm text-gray-600">Предупреждений</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="validations" className="space-y-6">
          <TabsList>
            <TabsTrigger value="validations">Результаты валидации</TabsTrigger>
            <TabsTrigger value="registry">Сверка с реестрами</TabsTrigger>
            <TabsTrigger value="rules">Правила проверки</TabsTrigger>
          </TabsList>

          {/* Результаты валидации */}
          <TabsContent value="validations">
            <Card>
              <CardHeader>
                <CardTitle>Результаты проверок</CardTitle>
                <CardDescription>Детализация всех выполненных проверок</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Фильтры */}
                <div className="flex gap-4 mb-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        placeholder="Поиск по документам, полям..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-gray-500" />
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="border border-gray-300 rounded-md px-3 py-2 text-sm"
                    >
                      <option value="all">Все</option>
                      <option value="valid">Прошедшие</option>
                      <option value="invalid">С ошибками</option>
                    </select>
                  </div>
                </div>

                {/* Список валидаций */}
                <div className="space-y-3">
                  {filteredValidations.map((validation) => (
                    <div
                      key={validation.id}
                      className={`p-4 rounded-lg border transition-colors ${
                        validation.isValid ? 'border-green-200 bg-green-50/50' : 'border-red-200 bg-red-50/50'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          {getSeverityIcon(validation.severity)}
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <p className="font-medium">{validation.documentTitle}</p>
                              <Badge variant={getSeverityColor(validation.severity)}>
                                {getSeverityLabel(validation.severity)}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600">
                              <span className="font-medium">{validation.fieldName}</span> ({validation.fieldType})
                            </p>
                            <div className="mt-2 grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="text-gray-500">Ожидалось:</span>
                                <span className="ml-2 font-mono">{validation.expectedValue}</span>
                              </div>
                              <div>
                                <span className="text-gray-500">Получено:</span>
                                <span className="ml-2 font-mono">{validation.actualValue}</span>
                              </div>
                            </div>
                            {validation.message && (
                              <p className="mt-2 text-sm text-gray-700">{validation.message}</p>
                            )}
                          </div>
                        </div>
                        {validation.isValid ? (
                          <CheckCircle className="w-6 h-6 text-green-500" />
                        ) : (
                          <XCircle className="w-6 h-6 text-red-500" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Сверка с реестрами */}
          <TabsContent value="registry">
            <Card>
              <CardHeader>
                <CardTitle>Сверка с внешними источниками</CardTitle>
                <CardDescription>Проверка данных по справочникам и реестрам</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockRegistryChecks.map((check) => (
                    <div key={check.id} className="flex items-center justify-between p-4 rounded-lg border">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-md flex items-center justify-center ${
                          check.status === 'found' ? 'bg-green-100' : 'bg-red-100'
                        }`}>
                          {check.status === 'found' ? (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          ) : (
                            <XCircle className="w-5 h-5 text-red-600" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">
                            {check.status === 'found' ? check.name : 'Не найдено'}
                          </p>
                          <p className="text-sm text-gray-500">
                            ИНН: {check.inn} • {check.registry}
                          </p>
                        </div>
                      </div>
                      <Badge variant={check.status === 'found' ? 'success' : 'destructive'}>
                        {check.status === 'found' ? 'Найдено' : 'Не найдено'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Правила проверки */}
          <TabsContent value="rules">
            <Card>
              <CardHeader>
                <CardTitle>Настроенные правила валидации</CardTitle>
                <CardDescription>Активные правила для проверки документов</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { id: '1', name: 'Формат даты', description: 'Проверка соответствия формату YYYY-MM-DD', enabled: true },
                    { id: '2', name: 'Формат ИНН', description: 'Проверка длины и контрольной суммы ИНН', enabled: true },
                    { id: '3', name: 'Формат телефона', description: 'Проверка формата +7 (XXX) XXX-XX-XX', enabled: true },
                    { id: '4', name: 'Арифметика сумм', description: 'Проверка соответствия итоговых сумм', enabled: true },
                    { id: '5', name: 'Аномалии сумм', description: 'Обнаружение выбросов в суммах документов', enabled: true },
                    { id: '6', name: 'Сумма прописью', description: 'Сверка суммы прописью с цифровым значением', enabled: true },
                    { id: '7', name: 'Сверка с ЕГРЮЛ', description: 'Проверка контрагентов по реестру ЕГРЮЛ', enabled: false },
                  ].map((rule) => (
                    <div key={rule.id} className="flex items-center justify-between p-4 rounded-lg border">
                      <div>
                        <p className="font-medium">{rule.name}</p>
                        <p className="text-sm text-gray-500">{rule.description}</p>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm ${
                        rule.enabled ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {rule.enabled ? 'Включено' : 'Отключено'}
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
