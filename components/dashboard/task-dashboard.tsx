"use client"

import { useState, useEffect } from "react"
import TaskForm from "@/components/tasks/task-form"
import TaskList from "@/components/tasks/task-list"
import TaskFilters from "@/components/tasks/task-filters"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Task {
  id: string
  title: string
  description: string
  priority: "low" | "medium" | "high"
  deadline: string
  completed: boolean
  userId: string
}

export default function TaskDashboard({ user }: { user: any }) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [filter, setFilter] = useState<"all" | "completed" | "pending">("all")
  const [sortBy, setSortBy] = useState<"deadline" | "priority">("deadline")
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)

  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem(`tasks_${user.id}`) || "[]")
    setTasks(storedTasks)
  }, [user.id])

  const saveTasks = (newTasks: Task[]) => {
    localStorage.setItem(`tasks_${user.id}`, JSON.stringify(newTasks))
    setTasks(newTasks)
  }

  const handleAddTask = (taskData: Omit<Task, "id" | "userId" | "completed">) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      userId: user.id,
      completed: false,
    }
    saveTasks([...tasks, newTask])
    setShowForm(false)
  }

  const handleUpdateTask = (updatedTask: Task) => {
    const updated = tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t))
    saveTasks(updated)
    setEditingTask(null)
    setShowForm(false)
  }

  const handleDeleteTask = (id: string) => {
    saveTasks(tasks.filter((t) => t.id !== id))
  }

  const handleToggleComplete = (id: string) => {
    const updated = tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    saveTasks(updated)
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed
    if (filter === "pending") return !task.completed
    return true
  })

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === "deadline") {
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
    }
    const priorityOrder = { high: 0, medium: 1, low: 2 }
    return priorityOrder[a.priority] - priorityOrder[b.priority]
  })

  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.completed).length,
    pending: tasks.filter((t) => !t.completed).length,
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{stats.pending}</div>
          </CardContent>
        </Card>
      </div>

      {/* Form and Filters Section */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
        {showForm && (
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>{editingTask ? "Edit Task" : "New Task"}</CardTitle>
            </CardHeader>
            <CardContent>
              <TaskForm
                onSubmit={editingTask ? handleUpdateTask : handleAddTask}
                initialData={editingTask || undefined}
                onCancel={() => {
                  setShowForm(false)
                  setEditingTask(null)
                }}
              />
            </CardContent>
          </Card>
        )}

        <div className={showForm ? "lg:col-span-3" : "lg:col-span-4"}>
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <Button
              onClick={() => {
                setShowForm(true)
                setEditingTask(null)
              }}
              className="w-full sm:w-auto"
            >
              + Add New Task
            </Button>
            <TaskFilters filter={filter} setFilter={setFilter} sortBy={sortBy} setSortBy={setSortBy} />
          </div>

          <TaskList
            tasks={sortedTasks}
            onToggleComplete={handleToggleComplete}
            onEdit={(task) => {
              setEditingTask(task)
              setShowForm(true)
            }}
            onDelete={handleDeleteTask}
          />
        </div>
      </div>
    </div>
  )
}
