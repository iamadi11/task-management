import { useDispatch, useSelector } from 'react-redux'
import { useMemo } from 'react'
import type { RootState, AppDispatch } from '@/store'
import { addTask, updateTask, deleteTask } from '@/store/tasksSlice'
import { filterAndSort } from '@/utils/taskUtils'
import type { FilterState, TaskFormData } from '@/types'

export function useTasks(filter?: FilterState) {
  const dispatch = useDispatch<AppDispatch>()
  const allTasks = useSelector((state: RootState) => state.tasks)

  const tasks = useMemo(
    () => (filter ? filterAndSort(allTasks, filter) : allTasks),
    [allTasks, filter]
  )

  return {
    tasks,
    allTasks,
    addTask: (data: TaskFormData) => dispatch(addTask(data)),
    updateTask: (id: string, data: TaskFormData) => dispatch(updateTask({ id, data })),
    deleteTask: (id: string) => dispatch(deleteTask(id)),
  }
}
