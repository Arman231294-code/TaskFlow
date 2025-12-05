"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Trash2, Edit2 } from "lucide-react"
import { format } from "date-fns"

interface Task {
  id: string
  title: string
  description: string
  priority: "low" | "medium" | "high"
  deadline: string
  completed: boolean
  userId: string
}

const priorityColors = {
  high: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  low: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
}

export default function TaskList({
  tasks,
  onToggleComplete,
  onEdit,
  onDelete,
}: {
  tasks: Task[]
  onToggleComplete: (id: string) => void
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
}) {
  if (tasks.length === 0) {
    return (
      <Card className="p-8 text-center text-muted-foreground">
        No tasks found. Create your first task to get started!
      </Card>
    )
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <Card key={task.id} className="p-4 hover:shadow-md transition-shadow">
          <div className="flex flex-col sm:flex-row sm:items-start gap-4">
            <Checkbox checked={task.completed} onCheckedChange={() => onToggleComplete(task.id)} className="mt-1" />
            <div className="flex-1 min-w-0">
              <h3 className={`font-semibold text-base ${task.completed ? "line-through text-muted-foreground" : ""}`}>
                {task.title}
              </h3>
              {task.description && <p className="text-sm text-muted-foreground mt-1">{task.description}</p>}
              <div className="flex flex-wrap gap-2 mt-3">
                <span className={`text-xs font-medium px-2 py-1 rounded ${priorityColors[task.priority]}`}>
                  {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                </span>
                <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                  {format(new Date(task.deadline), "MMM d, yyyy")}
                </span>
              </div>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <Button variant="outline" size="icon" onClick={() => onEdit(task)} className="h-9 w-9">
                <Edit2 className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => onDelete(task.id)}
                className="h-9 w-9 text-destructive hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
