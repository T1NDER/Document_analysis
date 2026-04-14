"use client"

import React, { useState } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  BarChart3,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  FileText,
  Calendar,
  Download
} from 'lucide-react'

// Моковые данные аналитики
const mockAggregatedData = {
  totalAmount: 12450000,
  averageAmount: 156000,
  totalDocuments: 798,
  totalContractors: 45,
  period: 'Апрель 2026'
}

// Моковые данные по типам документов
const mockDocTypeStats = [
  { type: 'Финансовые', count: 456, amount: 8900000, percentage: 57 },
  { type: 'Юридические', count: 189, amount: 2340000, percentage: 24 },
  { type: 'Кадровые', count: 89, amount: 0, percentage: 11 },
  { type: 'Медицинские', count: 45, amount: 560000, percentage: 6 },
  { type: 'Технические', count: 19, amount: 650000, percentage: 2 },
]

// Моковые данные по контрагентам
const mockContractorStats = [
  { name: 'ООО "Ромашка"', documents: 45, amount: 2340000, percentage: 19 },
  { name: 'АО "Василек"', documents: 38, amount: 1890000, percentage: 15 },
  { name: 'ИП Иванов А.А.', documents: 32, amount: 1560000, percentage: 13 },
  { name: 'ООО "Партнер"', documents: 28, amount: 1230000, percentage: 10 },
  { name: 'ЗАО "Техно"', documents: 24, amount: 1100000, percentage: 9 },
]

// Моковые данные по месяцам
const mockMonthlyData = [
  { month: 'Ноя 2025', documents: 120, amount: 1800000 },
  { month: 'Дек 2025', documents: 145, amount: 2100000 },
  { month: 'Янв 2026', documents: 98, amount: 1450000 },
  { month: 'Фев 2026', documents: 156, amount: 2340000 },
  { month: 'Мар 2026', documents: 189, amount: 2800000 },
  { month: 'Апр 2026', documents: 210, amount: 3200000 },
]

// Прогноз
const mockForecast = {
  nextMonth: { documents: 235, amount: 3500000, growth: 12 },
  nextQuarter: { documents: 680, amount: 10200000, growth: 15 }
}

export default function AnalyticsPage() {
  const [period, setPeriod] = useState('month')
  const [chartType, setChartType] = useState('documents')

  const maxMonthlyAmount = Math.max(...mockMonthlyData.map(d => d.amount))

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Бизнес-аналитика</h1>
            <p className="text-gray-600 mt-1">Агрегация данных, отчёты и прогнозирование</p>
          </div>
          <div className="flex gap-2">
            <Select value={period} onValueChange={setPeriod}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">Неделя</SelectItem>
                <SelectItem value="month">Месяц</SelectItem>
                <SelectItem value="quarter">Квартал</SelectItem>
                <SelectItem value="year">Год</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Экспорт
            </Button>
          </div>
        </div>

        {/* Ключевые метрики */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Общая сумма</CardTitle>
              <DollarSign className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockAggregatedData.totalAmount.toLocaleString('ru-RU')} ₽</div>
              <div className="flex items-center mt-1 text-green-600 text-sm">
                <TrendingUp className="w-4 h-4 mr-1" />
                +18% к прошлому месяцу
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Средняя сумма</CardTitle>
              <BarChart3 className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockAggregatedData.averageAmount.toLocaleString('ru-RU')} ₽</div>
              <div className="flex items-center mt-1 text-green-600 text-sm">
                <TrendingUp className="w-4 h-4 mr-1" />
                +5% к прошлому месяцу
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Документы</CardTitle>
              <FileText className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockAggregatedData.totalDocuments}</div>
              <div className="flex items-center mt-1 text-green-600 text-sm">
                <TrendingUp className="w-4 h-4 mr-1" />
                +11% к прошлому месяцу
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Контрагенты</CardTitle>
              <Users className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockAggregatedData.totalContractors}</div>
              <div className="flex items-center mt-1 text-green-600 text-sm">
                <TrendingUp className="w-4 h-4 mr-1" />
                +3 новых контрагента
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="charts" className="space-y-6">
          <TabsList>
            <TabsTrigger value="charts">Графики</TabsTrigger>
            <TabsTrigger value="contractors">Контрагенты</TabsTrigger>
            <TabsTrigger value="types">По типам</TabsTrigger>
            <TabsTrigger value="forecast">Прогноз</TabsTrigger>
          </TabsList>

          {/* Графики */}
          <TabsContent value="charts">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Динамика по месяцам</span>
                  <Select value={chartType} onValueChange={setChartType}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="documents">Количество документов</SelectItem>
                      <SelectItem value="amount">Сумма документов</SelectItem>
                    </SelectContent>
                  </Select>
                </CardTitle>
                <CardDescription>
                  Тренд обработки документов за последние 6 месяцев
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Имитация графика */}
                <div className="space-y-3">
                  {mockMonthlyData.map((data, index) => {
                    const value = chartType === 'documents' ? data.documents : data.amount
                    const maxValue = chartType === 'documents' 
                      ? Math.max(...mockMonthlyData.map(d => d.documents))
                      : maxMonthlyAmount
                    const percentage = (value / maxValue) * 100
                    
                    return (
                      <div key={index} className="flex items-center gap-4">
                        <div className="w-20 text-sm text-gray-600">{data.month}</div>
                        <div className="flex-1">
                          <div className="h-8 bg-gray-100 rounded-md relative overflow-hidden">
                            <div 
                              className="h-full bg-blue-500 rounded-md transition-all duration-500"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                        <div className="w-28 text-right font-mono text-sm">
                          {chartType === 'documents' 
                            ? `${data.documents} шт.`
                            : `${(data.amount / 1000000).toFixed(1)} млн ₽`
                          }
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Контрагенты */}
          <TabsContent value="contractors">
            <Card>
              <CardHeader>
                <CardTitle>Топ контрагентов</CardTitle>
                <CardDescription>
                  Рейтинг по количеству документов и суммам
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockContractorStats.map((contractor, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg border hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-sm font-bold text-blue-600">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium">{contractor.name}</p>
                          <p className="text-sm text-gray-500">{contractor.documents} документов</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-mono font-medium">
                          {contractor.amount > 0 ? `${(contractor.amount / 1000000).toFixed(1)} млн ₽` : '-'}
                        </p>
                        <p className="text-sm text-gray-500">{contractor.percentage}% от общего числа</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* По типам */}
          <TabsContent value="types">
            <Card>
              <CardHeader>
                <CardTitle>Распределение по типам документов</CardTitle>
                <CardDescription>
                  Статистика обработки документов по категориям
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockDocTypeStats.map((stat, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="font-medium">{stat.type}</p>
                        <div className="flex items-center gap-4">
                          <span className="text-sm text-gray-500">{stat.count} документов</span>
                          <Badge variant="secondary">{stat.percentage}%</Badge>
                        </div>
                      </div>
                      <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full transition-all duration-500"
                          style={{ width: `${stat.percentage}%` }}
                        />
                      </div>
                      {stat.amount > 0 && (
                        <p className="text-sm text-gray-600">
                          Сумма: {stat.amount.toLocaleString('ru-RU')} ₽
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Прогноз */}
          <TabsContent value="forecast">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Прогнозирование
                </CardTitle>
                <CardDescription>
                  Прогноз на основе исторических данных
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="border-2 border-green-200 bg-green-50/50">
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-2 mb-4">
                        <Calendar className="w-5 h-5 text-green-600" />
                        <h3 className="font-medium">Следующий месяц</h3>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <p className="text-sm text-gray-600">Ожидается документов</p>
                          <p className="text-2xl font-bold">{mockForecast.nextMonth.documents}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Ожидаемая сумма</p>
                          <p className="text-2xl font-bold">
                            {(mockForecast.nextMonth.amount / 1000000).toFixed(1)} млн ₽
                          </p>
                        </div>
                        <div className="flex items-center text-green-600">
                          <TrendingUp className="w-4 h-4 mr-1" />
                          <span>Рост +{mockForecast.nextMonth.growth}%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-blue-200 bg-blue-50/50">
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-2 mb-4">
                        <Calendar className="w-5 h-5 text-blue-600" />
                        <h3 className="font-medium">Следующий квартал</h3>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <p className="text-sm text-gray-600">Ожидается документов</p>
                          <p className="text-2xl font-bold">{mockForecast.nextQuarter.documents}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Ожидаемая сумма</p>
                          <p className="text-2xl font-bold">
                            {(mockForecast.nextQuarter.amount / 1000000).toFixed(1)} млн ₽
                          </p>
                        </div>
                        <div className="flex items-center text-blue-600">
                          <TrendingUp className="w-4 h-4 mr-1" />
                          <span>Рост +{mockForecast.nextQuarter.growth}%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
