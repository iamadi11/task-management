import { useState } from 'react'
import type { Task, TaskFormData } from '@/types'
import { useTasks } from '@/hooks/useTasks'
import TaskList from '@/components/TaskList'
import Modal from '@/components/Modal'
import TaskForm from '@/components/TaskForm'
import ConfirmDialog from '@/components/ConfirmDialog'

export default function CompletedTasksPage() {
  const [editingTask, setEditingTask] = useState<Task | undefined>()
  const [deletingId, setDeletingId] = useState<string | undefined>()

  const { tasks, updateTask, deleteTask } = useTasks({ status: 'Completed', sortDirection: 'desc' })

  const handleFormSubmit = (data: TaskFormData) => {
    if (!editingTask) return
    updateTask(editingTask.id, data)
    setEditingTask(undefined)
  }

  const handleDeleteConfirm = () => {
    if (!deletingId) return
    deleteTask(deletingId)
    setDeletingId(undefined)
  }

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Completed Tasks</h2>
          <p className="mt-0.5 text-sm text-zinc-500">
            {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'} completed
          </p>
        </div>
      </div>

      <TaskList
        tasks={tasks}
        onEdit={setEditingTask}
        onDelete={setDeletingId}
        emptyMessage="No completed tasks yet — keep going!"
      />

      <Modal
        isOpen={!!editingTask}
        onClose={() => setEditingTask(undefined)}
        title="Edit Task"
      >
        <TaskForm
          key={editingTask?.id}
          initialTask={editingTask}
          onSubmit={handleFormSubmit}
          onClose={() => setEditingTask(undefined)}
        />
      </Modal>

      <ConfirmDialog
        isOpen={!!deletingId}
        message="This task will be permanently deleted. This action cannot be undone."
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeletingId(undefined)}
      />
    </>
  )
}
