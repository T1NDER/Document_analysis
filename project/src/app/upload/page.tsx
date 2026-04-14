"use client"

import React, { useState } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { 
  Upload, 
  FileJson, 
  FileCode, 
  FileText, 
  AlertCircle,
  CheckCircle,
  Loader2,
  CloudUpload
} from 'lucide-react'

// Типы документов
const docTypes = [
  { value: 'financial', label: 'Финансовый документ' },
  { value: 'legal', label: 'Юридический документ' },
  { value: 'hr', label: 'Кадровый документ' },
  { value: 'medical', label: 'Медицинский документ' },
  { value: 'technical', label: 'Технический документ' },
]

// Моковые данные загруженных документов
const mockUploadedDocs = [
  { id: '1', title: 'Счет-фактура №1234.json', type: 'financial', status: 'success', date: '2026-04-13 14:30' },
  { id: '2', title: 'Договор поставки.xml', type: 'legal', status: 'processing', date: '2026-04-13 14:25' },
  { id: '3', title: 'Акт выполненных работ.json', type: 'financial', status: 'error', date: '2026-04-13 14:20' },
]

export default function UploadPage() {
  const [isDragging, setIsDragging] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [manualData, setManualData] = useState('')
  const [manualDocType, setManualDocType] = useState('financial')
  const [manualTitle, setManualTitle] = useState('')
  const [uploadedDocs, setUploadedDocs] = useState(mockUploadedDocs)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    // Имитация загрузки файлов
    setIsUploading(true)
    setTimeout(() => {
      setUploadedDocs([
        { id: Date.now().toString(), title: 'Новый файл.json', type: 'financial', status: 'success', date: new Date().toLocaleString('ru-RU') },
        ...uploadedDocs
      ])
      setIsUploading(false)
    }, 1500)
  }

  const handleFileSelect = () => {
    // Имитация выбора файлов
    setIsUploading(true)
    setTimeout(() => {
      setUploadedDocs([
        { id: Date.now().toString(), title: 'Выбранный файл.xml', type: 'legal', status: 'success', date: new Date().toLocaleString('ru-RU') },
        ...uploadedDocs
      ])
      setIsUploading(false)
    }, 1500)
  }

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (manualTitle && manualData) {
      setUploadedDocs([
        { id: Date.now().toString(), title: `${manualTitle} (ручной ввод)`, type: manualDocType, status: 'success', date: new Date().toLocaleString('ru-RU') },
        ...uploadedDocs
      ])
      setManualData('')
      setManualTitle('')
    }
  }

  const handleApiImport = () => {
    // Имитация импорта из API
    setIsUploading(true)
    setTimeout(() => {
      setUploadedDocs([
        { id: Date.now().toString(), title: 'Импорт из OCR API', type: 'financial', status: 'success', date: new Date().toLocaleString('ru-RU') },
        ...uploadedDocs
      ])
      setIsUploading(false)
    }, 2000)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'processing':
        return <Loader2 className="w-4 h-4 text-yellow-500 animate-spin" />
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-500" />
      default:
        return null
    }
  }

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      success: 'Успешно',
      processing: 'Обработка',
      error: 'Ошибка',
    }
    return labels[status] || status
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      success: 'success',
      processing: 'warning',
      error: 'destructive',
    }
    return colors[status] as any
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Загрузка документов</h1>
          <p className="text-gray-600 mt-1">Импорт данных из различных источников</p>
        </div>

        <Tabs defaultValue="upload" className="space-y-6">
          <TabsList>
            <TabsTrigger value="upload" className="flex items-center gap-2">
              <CloudUpload className="w-4 h-4" />
              Загрузка файлов
            </TabsTrigger>
            <TabsTrigger value="api" className="flex items-center gap-2">
              <FileCode className="w-4 h-4" />
              API импорт
            </TabsTrigger>
            <TabsTrigger value="manual" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Ручной ввод
            </TabsTrigger>
          </TabsList>

          {/* Загрузка файлов */}
          <TabsContent value="upload">
            <Card>
              <CardHeader>
                <CardTitle>Загрузка JSON/XML файлов</CardTitle>
                <CardDescription>
                  Перетащите файлы или нажмите для выбора. Поддерживаются форматы JSON и XML
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div
                  className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
                    isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
                  }`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-lg font-medium text-gray-700 mb-2">
                    Перетащите файлы сюда
                  </p>
                  <p className="text-sm text-gray-500 mb-4">
                    Поддерживаемые форматы: .json, .xml
                  </p>
                  <Button onClick={handleFileSelect} disabled={isUploading}>
                    {isUploading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Загрузка...
                      </>
                    ) : (
                      'Выбрать файлы'
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* API импорт */}
          <TabsContent value="api">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileCode className="w-5 h-5" />
                  Импорт из внешних OCR систем
                </CardTitle>
                <CardDescription>
                  Получение данных через API подключений
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="border-2 hover:border-blue-500 transition-colors cursor-pointer p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                        <FileJson className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">Tesseract OCR API</p>
                        <p className="text-sm text-gray-500">Подключено</p>
                      </div>
                    </div>
                  </Card>
                  <Card className="border-2 hover:border-blue-500 transition-colors cursor-pointer p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
                        <FileJson className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium">Google Vision API</p>
                        <p className="text-sm text-gray-500">Подключено</p>
                      </div>
                    </div>
                  </Card>
                </div>

                <Button onClick={handleApiImport} disabled={isUploading} className="w-full">
                  {isUploading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Импорт...
                    </>
                  ) : (
                    'Импортировать данные из API'
                  )}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Ручной ввод */}
          <TabsContent value="manual">
            <Card>
              <CardHeader>
                <CardTitle>Ручной ввод данных</CardTitle>
                <CardDescription>
                  Введите данные документа вручную для верификации
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleManualSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="title">Название документа</Label>
                      <Input
                        id="title"
                        value={manualTitle}
                        onChange={(e) => setManualTitle(e.target.value)}
                        placeholder="Счет-фактура №1234"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="type">Тип документа</Label>
                      <Select value={manualDocType} onValueChange={setManualDocType}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {docTypes.map((type) => (
                            <SelectItem key={type.value} value={type.value}>
                              {type.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="data">Данные документа (JSON)</Label>
                    <Textarea
                      id="data"
                      value={manualData}
                      onChange={(e) => setManualData(e.target.value)}
                      placeholder='{"invoice_number": "1234", "date": "2026-04-13", "amount": 15000.00}'
                      className="font-mono min-h-[200px]"
                      required
                    />
                  </div>
                  <Button type="submit">Добавить документ</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Список загруженных документов */}
        <Card>
          <CardHeader>
            <CardTitle>Последние загрузки</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {uploadedDocs.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between p-4 rounded-lg border hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-md bg-gray-100 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <p className="font-medium">{doc.title}</p>
                      <p className="text-sm text-gray-500">{doc.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={getStatusColor(doc.status)}>
                      {getStatusLabel(doc.status)}
                    </Badge>
                    {getStatusIcon(doc.status)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
