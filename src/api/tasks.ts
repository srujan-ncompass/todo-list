import { AuthError, request } from './auth'

export interface Task {
  id: string
  name: string
  deadline: string
  status: 'TODO' | 'IN_PROGRESS' | 'DONE'
}

export interface CreateTaskRequest {
  name: string
  deadline: string
}

const TASKS_ENDPOINT = '/tasks'

export async function listTasks(): Promise<Task[]> {
  const body = await request<Task[] | { data: Task[] }>(TASKS_ENDPOINT)
  // The API docs do not say whether the list is wrapped.
  const tasks = Array.isArray(body) ? body : body.data
  if (!Array.isArray(tasks)) throw new AuthError('We could not read your tasks. Please try again.')
  return tasks
}

export const createTask = (body: CreateTaskRequest) => request<unknown>(TASKS_ENDPOINT, body)
