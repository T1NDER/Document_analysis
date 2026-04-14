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
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Plus,
  Search,
  MessageSquare,
  Lightbulb
} from 'lucide-react'

// Моковые задачи
const mockTasks = [
  {
    id: '1',
    title: 'Исправить ошибку в ИНН',
    description: 'Проверить и исправить ИНН в договоре поставки',
    status: 'open',
    priority: 'high',
    assignedTo: 'Иванов А.',
    document: 'Договор поставки',
    created: '2026-04-13'
  },
  {
    id: '2',
    title: 'Сверить суммы в акте',
    description: 'Расхождение между суммой прописью и цифрами',
    status: 'in_progress',
    priority: 'high',
    assignedTo: 'Петрова М.',
    document: 'Акт выполненных работ №567',
    created: '2026-04-12'
  },
  {
    id: '3',
    title: 'Обновить данные контрагента',
    description: 'Проверить актуальность данных ООО "Ромашка Плюс"',
    status: 'open',
    priority: 'medium',
    assignedTo: 'Сидоров К.',
    document: 'Счет-фактура №1234',
    created: '2026-04-12'
  },
  {
    id: '4',
    title: 'Проверить аномалию суммы',
    description: 'Сумма 150000 выходит за пределы типичного диапазона',
    status: 'closed',
    priority: 'low',
    assignedTo: 'Иванов А.',
    document: 'Акт выполненных работ',
    created: '2026-04-10'
  }
]

// Моковые ошибки
const mockErrors = [
  {
    id: '1',
    type: 'format',
    message: 'Неверный формат даты в документе',
    document: 'Счет-фактура №1235',
    field: 'Дата выставления',
    severity: 'error',
    count: 12,
    trend: 'decreasing'
  },
  {
    id: '2',
    type: 'logic',
    message: 'Арифметическое несоответствие сумм',
    document: 'Акт выполненных работ №567',
    field: 'Итого сумма',
    severity: 'error',
    count: 8,
    trend: 'stable'
  },
  {
    id: '3',
    type: 'anomaly',
    message: 'Аномальное значение суммы',
    document: 'Разные документы',
    field: 'Сумма',
    severity: 'warning',
    count: 23,
    trend: 'increasing'
  },
  {
    id: '4',
    type: 'registry',
    message: 'Контрагент не найден в ЕГРЮЛ',
    document: 'Договор поставки v2',
    field: 'ИНН контрагента',
    severity: 'error',
    count: 5,
    trend: 'decreasing'
  }
]

// Моковая обратная связь для дообучения
const mockFeedbackSuggestions = [
  {
    id: '1',
    type: 'ocr_improvement',
    title: 'Улучшить распознавание дат',
    description: '12 документов с ошибками в формате даты за последнюю неделю',
    confidence: 85
  },
  {
    id: '2',
    type: 'field_detection',
    title: 'Определение поля "ИНН"',
    description: 'В 8 случаях поле ИНН было определено неверно',
    confidence: 72
  },
  {
    id: '3',
    type: 'anomaly_model',
    title: 'Модель аномалий',
    description: 'Обновить пороги аномалий для сумм > 100000',
    confidence: 91
  }
]

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'open':
      return <AlertTriangle className="w-4 h-4 text-red-500" />
    case 'in_progress':
      return <Clock className="w-4 h-4 text-yellow-500" />
    case 'closed':
      return <CheckCircle className="w-4 h-4 text-green-500" />
    default:
      return null
  }
}

const getStatusLabel = (status: string) => {
  const labels: Record<string, string> = {
    open: 'Открыта',
    in_progress: 'В работе',
    closed: 'Закрыта'
  }
  return labels[status] || status
}

const getStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    open: 'destructive',
    in_progress: 'warning',
    closed: 'success'
  }
  return colors[status] as any
}

const getPriorityLabel = (priority: string) => {
  const labels: Record<string, string> = {
    high: 'Высокий',
    medium: 'Средний',
    low: 'Низкий'
  }
  return labels[priority] || priority
}

const getPriorityColor = (priority: string) => {
  const colors: Record<string, string> = {
    high: 'destructive',
    medium: 'warning',
    low: 'secondary'
  }
  return colors[priority] as any
}

const getTrendIcon = (trend: string) => {
  switch (trend) {
    case 'increasing':
      return <XCircle className="w-4 h-4 text-red-500" />
    case 'decreasing':
      return <CheckCircle className="w-4 h-4 text-green-500" />
    case 'stable':
      return <Clock className="w-4 h-4 text-gray-500" />
    default:
      return null
  }
}

export default function QualityPage() {
  const [tasks, setTasks] = useState(mockTasks)
  const [showNewTask, setShowNewTask] = useState(false)
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [newTaskDescription, setNewTaskDescription] = useState('')
  const [newTaskPriority, setNewTaskPriority] = useState('medium')

  const handleAddTask = () => {
    if (newTaskTitle) {
      const newTask = {
        id: Date.now().toString(),
        title: newTaskTitle,
        description: newTaskDescription,
        status: 'open',
        priority: newTaskPriority,
        assignedTo: '-',
        document: '-',
        created: new Date().toLocaleDateString('ru-RU')
      }
      setTasks([newTask, ...tasks])
      setNewTaskTitle('')
      setNewTaskDescription('')
      setShowNewTask(false)
    }
  }

  const taskStats = {
    open: tasks.filter(t => t.status === 'open').length,
    inProgress: tasks.filter(t => t.status === 'in_progress').length,
    closed: tasks.filter(t => t.status === 'closed').length,
    highPriority: tasks.filter(t => t.priority === 'high').length
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Управление качеством</h1>
            <p className="text-gray-600 mt-1">Визуализация ошибок, задачи и обратная связь</p>
          </div>
          <Button onClick={() => setShowNewTask(!showNewTask)} className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Новая задача
          </Button>
        </div>

        {/* Статистика задач */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-red-600">{taskStats.open}</div>
              <p className="text-sm text-gray-600">Открытых задач</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-yellow-600">{taskStats.inProgress}</div>
              <p className="text-sm text-gray-600">В работе</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">{taskStats.closed}</div>
              <p className="text-sm text-gray-600">Закрыто</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-orange-600">{taskStats.highPriority}</div>
              <p className="text-sm text-gray-600">Высокий приоритет</p>
            </CardContent>
          </Card>
        </div>

        {/* Форма создания задачи */}
        {showNewTask && (
          <Card>
            <CardHeader>
              <CardTitle>Создать новую задачу</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="task-title">Название задачи</Label>
                  <Input
                    id="task-title"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder="Опишите задачу кратко"
                  />
                </div>
                <div>
                  <Label htmlFor="task-desc">Описание</Label>
                  <Textarea
                    id="task-desc"
                    value={newTaskDescription}
                    onChange={(e) => setNewTaskDescription(e.target.value)}
                    placeholder="Подробное описание задачи"
                    className="min-h-[100px]"
                  />
                </div>
                <div>
                  <Label htmlFor="task-priority">Приоритет</Label>
                  <Select value={newTaskPriority} onValueChange={setNewTaskPriority}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">Высокий</SelectItem>
                      <SelectItem value="medium">Средний</SelectItem>
                      <SelectItem value="low">Низкий</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleAddTask}>Создать задачу</Button>
                  <Button variant="outline" onClick={() => setShowNewTask(false)}>
                    Отмена
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <Tabs defaultValue="tasks" className="space-y-6">
          <TabsList>
            <TabsTrigger value="tasks">Задачи</TabsTrigger>
            <TabsTrigger value="errors">Визуализация ошибок</TabsTrigger>
            <TabsTrigger value="feedback">Обратная связь для ML</TabsTrigger>
          </TabsList>

          {/* Задачи */}
          <TabsContent value="tasks">
            <Card>
              <CardHeader>
                <CardTitle>Все задачи</CardTitle>
                <CardDescription>
                  Задачи на доработку и исправление ошибок
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {tasks.map((task) => (
                    <div key={task.id} className="p-4 rounded-lg border hover:bg-gray-50 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          {getStatusIcon(task.status)}
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <p className="font-medium">{task.title}</p>
                              <Badge variant={getPriorityColor(task.priority)}>
                                {getPriorityLabel(task.priority)}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{task.description}</p>
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              <span>Документ: {task.document}</span>
                              <span>Исполнитель: {task.assignedTo}</span>
                              <span>Создана: {task.created}</span>
                            </div>
                          </div>
                        </div>
                        <Badge variant={getStatusColor(task.status)}>
                          {getStatusLabel(task.status)}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Визуализация ошибок */}
          <TabsContent value="errors">
            <Card>
              <CardHeader>
                <CardTitle>Анализ ошибок</CardTitle>
                <CardDescription>
                  Типичные ошибки и их динамика
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockErrors.map((error) => (
                    <div key={error.id} className="p-4 rounded-lg border">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-start gap-3">
                          <div className={`w-10 h-10 rounded-md flex items-center justify-center ${
                            error.severity === 'error' ? 'bg-red-100' : 'bg-yellow-100'
                          }`}>
                            {error.severity === 'error' ? (
                              <XCircle className="w-5 h-5 text-red-600" />
                            ) : (
                              <AlertTriangle className="w-5 h-5 text-yellow-600" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium">{error.message}</p>
                            <p className="text-sm text-gray-500">
                              Документ: {error.document} • Поле: {error.field}
                            </p>
                          </div>
                        </div>
                        <Badge variant={error.severity === 'error' ? 'destructive' : 'warning'}>
                          {error.severity === 'error' ? 'Ошибка' : 'Предупреждение'}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                        <div className="flex items-center gap-4">
                          <span className="text-sm font-medium">Количество: {error.count}</span>
                          <div className="flex items-center gap-1">
                            <span className="text-sm text-gray-500">Тренд:</span>
                            {getTrendIcon(error.trend)}
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          Подробнее
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Обратная связь для ML */}
          <TabsContent value="feedback">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-yellow-500" />
                  Предложения для дообучения моделей
                </CardTitle>
                <CardDescription>
                  Автоматически сгенерированные рекомендации на основе ошибок
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockFeedbackSuggestions.map((suggestion) => (
                    <div key={suggestion.id} className="p-4 rounded-lg border bg-gradient-to-r from-blue-50/50 to-transparent">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-medium">{suggestion.title}</p>
                          <p className="text-sm text-gray-600">{suggestion.description}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-blue-600">{suggestion.confidence}%</div>
                          <p className="text-xs text-gray-500">Уверенность</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200">
                        <span className="text-sm text-gray-500">
                          Тип: {suggestion.type === 'ocr_improvement' ? 'Улучшение OCR' : 
                                 suggestion.type === 'field_detection' ? 'Определение полей' : 'Модель аномалий'}
                        </span>
                        <Button size="sm">Применить</Button>
                      </div>
                    </div>
                  ))}
                </div>

                <Card className="mt-6 border-2 border-dashed">
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="font-medium mb-2">Добавить ручную обратную связь</p>
                      <p className="text-sm text-gray-500 mb-4">
                        Опишите ошибки или неточности, которые вы заметили в работе системы
                      </p>
                      <Textarea 
                        placeholder="Опишите, что можно улучшить в распознавании или валидации..."
                        className="min-h-[100px] mb-4"
                      />
                      <Button>Отправить обратную связь</Button>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
