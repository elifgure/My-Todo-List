import React from "react"
import { Calendar, CheckCircle, Circle, Trash2, Edit } from "lucide-react"
import { Task } from "../types"

interface TaskCardProps {
  task: Task
  onToggleComplete: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string) => void
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onToggleComplete, onDelete, onEdit }) => {
  // Handle undefined task
  if (!task) {
    return (
      <div className="bg-white p-4 rounded-lg border border-gray-200 animate-pulse">
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
      </div>
    )
  }

  const priorityColors = {
    low: "border-l-green-500",
    medium: "border-l-yellow-500",
    high: "border-l-red-500",
  }

  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return "Tarih belirtilmemiş"
    return new Date(dateString).toLocaleDateString("tr-TR")
  }

  return (
    <div
      className={`bg-white p-4 rounded-lg border-l-4 ${priorityColors[task.priority]} shadow-sm hover:shadow-md transition-shadow`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1">
          <button
            onClick={() => onToggleComplete && onToggleComplete(task.id)}
            className="mt-1 text-gray-400 hover:text-green-500 transition-colors"
          >
            {task.completed ? <CheckCircle className="w-5 h-5 text-green-500" /> : <Circle className="w-5 h-5" />}
          </button>

          <div className="flex-1">
            <h3 className={`font-medium ${task.completed ? "line-through text-gray-500" : "text-gray-900"}`}>
              {task.title}
            </h3>
            {task.description && <p className="text-sm text-gray-600 mt-1">{task.description}</p>}

            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
              {task.dueDate && (
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(task.dueDate)}</span>
                </div>
              )}
              {task.category && (
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>{task.category}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => onEdit && onEdit(task.id)}
            className="text-gray-400 hover:text-blue-500 transition-colors"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete && onDelete(task.id)}
            className="text-gray-400 hover:text-red-500 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default TaskCard
