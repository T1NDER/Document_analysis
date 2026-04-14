"use client"

import React, { useState } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  GitCompare,
  FileText,
  ArrowRight,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Search
} from 'lucide-react'

// Моковые данные документов для сравнения
const mockDocuments = [
  { id: '1', title: 'Счет-фактура №1234 (оригинал)', date: '2026-04-01' },
  { id: '2', title: 'Счет-фактура №1234 (копия)', date: '2026-04-13' },
  { id: '3', title: 'Договер поставки v1', date: '2026-03-15' },
  { id: '4', title: 'Договор поставки v2', date: '2026-04-01' },
  { id: '5', title: 'Акт выполненных работ №567', date: '2026-04-10' },
]

// Моковые результаты сравнения
const mockComparisonResults = [
  {
    id: '1',
    doc1: 'Счет-фактура №1234 (оригинал)',
    doc2: 'Счет-фактура №1234 (копия)',
    similarity: 85.5,
    differences: [
      { field: 'Номер документа', doc1Value: '1234', doc2Value: '1234', status: 'match' },
      { field: 'Дата', doc1Value: '2026-04-01', doc2Value: '2026-04-13', status: 'mismatch' },
      { field: 'Сумма', doc1Value: '15000.00', doc2Value: '15000.00', status: 'match' },
      { field: 'Контрагент', doc1Value: 'ООО "Ромашка"', doc2Value: 'ООО "Ромашка Плюс"', status: 'mismatch' },
      { field: 'ИНН', doc1Value: '7707083893', doc2Value: '7707083893', status: 'match' },
    ]
  },
  {
    id: '2',
    doc1: 'Договор поставки v1',
    doc2: 'Договор поставки v2',
    similarity: 72.3,
    differences: [
      { field: 'Дата заключения', doc1Value: '2026-03-15', doc2Value: '2026-04-01', status: 'mismatch' },
      { field: 'Сумма договора', doc1Value: '500000.00', doc2Value: '550000.00', status: 'mismatch' },
      { field: 'Срок действия', doc1Value: '12 месяцев', doc2Value: '24 месяца', status: 'mismatch' },
      { field: 'Поставщик', doc1Value: 'АО "Василек"', doc2Value: 'АО "Василек"', status: 'match' },
    ]
  }
]

// Моковые дубликаты
const mockDuplicates = [
  {
    id: '1',
    documents: ['Счет-фактура №1234 (оригинал)', 'Счет-фактура №1234 (копия)'],
    similarity: 95.2,
    status: 'suspected'
  },
  {
    id: '2',
    documents: ['Акт №567 (скан)', 'Акт №567 (оригинал)'],
    similarity: 98.7,
    status: 'confirmed'
  }
]

export default function ComparisonPage() {
  const [doc1Id, setDoc1Id] = useState('')
  const [doc2Id, setDoc2Id] = useState('')
  const [isComparing, setIsComparing] = useState(false)
  const [showComparison, setShowComparison] = useState(false)
  const [activeComparison, setActiveComparison] = useState(0)

  const handleCompare = () => {
    if (doc1Id && doc2Id) {
      setIsComparing(true)
      setTimeout(() => {
        setIsComparing(false)
        setShowComparison(true)
      }, 1500)
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Сравнение документов</h1>
          <p className="text-gray-600 mt-1">Поиск дубликатов, версий и анализ расхождений</p>
        </div>

        <Tabs defaultValue="compare" className="space-y-6">
          <TabsList>
            <TabsTrigger value="compare" className="flex items-center gap-2">
              <GitCompare className="w-4 h-4" />
              Сравнение
            </TabsTrigger>
            <TabsTrigger value="diff">Анализ расхождений</TabsTrigger>
            <TabsTrigger value="duplicates">Дубликаты</TabsTrigger>
          </TabsList>

          {/* Сравнение документов */}
          <TabsContent value="compare">
            <Card>
              <CardHeader>
                <CardTitle>Выбор документов для сравнения</CardTitle>
                <CardDescription>
                  Выберите два документа для анализа различий
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <Label htmlFor="doc1">Документ 1 (эталон)</Label>
                    <Select value={doc1Id} onValueChange={setDoc1Id}>
                      <SelectTrigger>
                        <SelectValue placeholder="Выберите документ" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockDocuments.map((doc) => (
                          <SelectItem key={doc.id} value={doc.id}>
                            {doc.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="doc2">Документ 2</Label>
                    <Select value={doc2Id} onValueChange={setDoc2Id}>
                      <SelectTrigger>
                        <SelectValue placeholder="Выберите документ" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockDocuments.map((doc) => (
                          <SelectItem key={doc.id} value={doc.id}>
                            {doc.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button 
                  onClick={handleCompare} 
                  disabled={!doc1Id || !doc2Id || isComparing}
                  className="w-full"
                >
                  {isComparing ? (
                    <>
                      <GitCompare className="w-4 h-4 mr-2 animate-spin" />
                      Сравнение...
                    </>
                  ) : (
                    <>
                      <GitCompare className="w-4 h-4 mr-2" />
                      Сравнить документы
                    </>
                  )}
                </Button>

                {showComparison && (
                  <div className="mt-6 space-y-4">
                    <Card className="border-2 border-blue-200 bg-blue-50/50">
                      <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Результат сравнения</p>
                            <p className="text-sm text-gray-600">
                              {mockDocuments.find(d => d.id === doc1Id)?.title} ↔ {mockDocuments.find(d => d.id === doc2Id)?.title}
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="text-3xl font-bold text-blue-600">
                              {mockComparisonResults[0]?.similarity}%
                            </div>
                            <p className="text-sm text-gray-600">Сходство</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Таблица различий */}
                    <div className="border rounded-lg overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="text-left p-3 text-sm font-medium text-gray-600">Поле</th>
                            <th className="text-left p-3 text-sm font-medium text-gray-600">Документ 1</th>
                            <th className="text-left p-3 text-sm font-medium text-gray-600">Документ 2</th>
                            <th className="text-center p-3 text-sm font-medium text-gray-600">Статус</th>
                          </tr>
                        </thead>
                        <tbody>
                          {mockComparisonResults[0]?.differences.map((diff, index) => (
                            <tr key={index} className={`border-t ${diff.status === 'match' ? 'bg-green-50/30' : 'bg-red-50/30'}`}>
                              <td className="p-3 font-medium">{diff.field}</td>
                              <td className="p-3 font-mono text-sm">{diff.doc1Value}</td>
                              <td className="p-3 font-mono text-sm">{diff.doc2Value}</td>
                              <td className="p-3 text-center">
                                {diff.status === 'match' ? (
                                  <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                                ) : (
                                  <XCircle className="w-5 h-5 text-red-500 mx-auto" />
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Анализ расхождений */}
          <TabsContent value="diff">
            <Card>
              <CardHeader>
                <CardTitle>Выполненные сравнения</CardTitle>
                <CardDescription>
                  История сравнений с анализом расхождений
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockComparisonResults.map((result, index) => (
                    <Card key={result.id} className="cursor-pointer hover:border-blue-300 transition-colors" onClick={() => setActiveComparison(index)}>
                      <CardContent className="pt-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2">
                            <FileText className="w-5 h-5 text-gray-600" />
                            <span className="font-medium">{result.doc1}</span>
                            <ArrowRight className="w-4 h-4 text-gray-400" />
                            <FileText className="w-5 h-5 text-gray-600" />
                            <span className="font-medium">{result.doc2}</span>
                          </div>
                          <Badge variant={result.similarity > 80 ? 'warning' : 'destructive'}>
                            {result.similarity}% сходство
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div className="p-3 rounded-lg bg-green-100">
                            <p className="text-2xl font-bold text-green-600">
                              {result.differences.filter(d => d.status === 'match').length}
                            </p>
                            <p className="text-sm text-green-700">Совпадений</p>
                          </div>
                          <div className="p-3 rounded-lg bg-red-100">
                            <p className="text-2xl font-bold text-red-600">
                              {result.differences.filter(d => d.status === 'mismatch').length}
                            </p>
                            <p className="text-sm text-red-700">Расхождений</p>
                          </div>
                          <div className="p-3 rounded-lg bg-blue-100">
                            <p className="text-2xl font-bold text-blue-600">
                              {result.differences.length}
                            </p>
                            <p className="text-sm text-blue-700">Всего полей</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Дубликаты */}
          <TabsContent value="duplicates">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-yellow-500" />
                  Найденные дубликаты
                </CardTitle>
                <CardDescription>
                  Документы с высоким процентом сходства
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockDuplicates.map((duplicate) => (
                    <div key={duplicate.id} className="p-4 rounded-lg border">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          {duplicate.documents.map((doc, i) => (
                            <React.Fragment key={i}>
                              <span className="font-medium">{doc}</span>
                              {i === 0 && <ArrowRight className="w-4 h-4 text-gray-400" />}
                            </React.Fragment>
                          ))}
                        </div>
                        <Badge variant={duplicate.status === 'confirmed' ? 'destructive' : 'warning'}>
                          {duplicate.similarity}%
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">
                          Статус: {duplicate.status === 'confirmed' ? 'Подтвержденный дубликат' : 'Подозрение'}
                        </span>
                        <Button variant="outline" size="sm">
                          Просмотр
                        </Button>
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
