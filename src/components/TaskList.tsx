import type { Task } from '@/types'
import TaskCard from './TaskCard'
import EmptyState from './EmptyState'

interface TaskListProps {
  tasks: Task[]
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
  onAddTask?: () => void
  emptyMessage?: string
}

export default function TaskList({
  tasks,
  onEdit,
  onDelete,
  onAddTask,
  emptyMessage,
}: TaskListProps) {
  if (tasks.length === 0) {
    return <EmptyState message={emptyMessage} onAddTask={onAddTask} />
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tasks.map((task, index) => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          animationDelay={index * 60}
        />
      ))}
    </div>
  )
}
