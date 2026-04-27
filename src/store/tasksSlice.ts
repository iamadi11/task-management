import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Task, TaskFormData } from '@/types'

const STORAGE_KEY = 'taskflow_tasks'

function loadFromStorage(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Task[]) : []
  } catch {
    return []
  }
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: loadFromStorage(),
  reducers: {
    addTask: {
      reducer(state, action: PayloadAction<Task>) {
        state.push(action.payload)
      },
      prepare(data: TaskFormData) {
        return {
          payload: {
            ...data,
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
          } satisfies Task,
        }
      },
    },

    updateTask(state, action: PayloadAction<{ id: string; data: TaskFormData }>) {
      const idx = state.findIndex(t => t.id === action.payload.id)
      if (idx !== -1) {
        state[idx] = { ...state[idx], ...action.payload.data }
      }
    },

    deleteTask(state, action: PayloadAction<string>) {
      return state.filter(t => t.id !== action.payload)
    },
  },
})

export const { addTask, updateTask, deleteTask } = tasksSlice.actions
export default tasksSlice.reducer
