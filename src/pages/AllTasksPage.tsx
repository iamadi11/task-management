import { useState, useOptimistic } from 'react'
import type { Task, FilterState, TaskFormData } from '@/types'
import { useTasks } from '@/hooks/useTasks'
import FilterBar from '@/components/FilterBar'
import TaskList from '@/components/TaskList'
import Modal from '@/components/Modal'
import TaskForm from '@/components/TaskForm'
import ConfirmDialog from '@/components/ConfirmDialog'

const DEFAULT_FILTER: FilterState = { status: 'All', sortDirection: 'asc' }

interface AllTasksPageProps {
  onNewTask: () => void
  externalModal: { open: boolean; task?: Task; close: () => void }
}

export default function AllTasksPage({ onNewTask, externalModal }: AllTasksPageProps) {
  const [filter, setFilter] = useState<FilterState>(DEFAULT_FILTER)
  const [editingTask, setEditingTask] = useState<Task | undefined>()
  const [deletingId, setDeletingId] = useState<string | undefined>()

  const { tasks, addTask, updateTask, deleteTask } = useTasks(filter)

  // Optimistic removal — task disappears instantly before Redux dispatch
  const [optimisticTasks, applyOptimisticDelete] = useOptimistic(
    tasks,
    (state, id: string) => state.filter(t => t.id !== id)
  )

  const handleEdit = (task: Task) => setEditingTask(task)

  const handleDeleteRequest = (id: string) => setDeletingId(id)

  const handleDeleteConfirm = () => {
    if (!deletingId) return
    applyOptimisticDelete(deletingId)
    deleteTask(deletingId)
    setDeletingId(undefined)
  }

  const handleFormSubmit = (data: TaskFormData) => {
    if (editingTask) {
      updateTask(editingTask.id, data)
      setEditingTask(undefined)
    } else {
      addTask(data)
    }
    externalModal.close()
  }

  const handleFormClose = () => {
    setEditingTask(undefined)
    externalModal.close()
  }

  const isModalOpen = externalModal.open || !!editingTask

  return (
    <>
      <FilterBar filter={filter} onChange={setFilter} totalCount={optimisticTasks.length} />

      <TaskList
        tasks={optimisticTasks}
        onEdit={handleEdit}
        onDelete={handleDeleteRequest}
        onAddTask={onNewTask}
      />

      {/* Add / Edit modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleFormClose}
        title={editingTask ? 'Edit Task' : 'New Task'}
      >
        <TaskForm
          key={editingTask?.id ?? 'new'}
          initialTask={editingTask}
          onSubmit={handleFormSubmit}
          onClose={handleFormClose}
        />
      </Modal>

      {/* Delete confirmation */}
      <ConfirmDialog
        isOpen={!!deletingId}
        message="This task will be permanently deleted. This action cannot be undone."
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeletingId(undefined)}
      />
    </>
  )
}
