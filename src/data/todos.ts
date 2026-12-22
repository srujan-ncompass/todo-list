export interface Todo {
  id: string
  title: string
  due: string
  done: boolean
}

export const TODOS: Todo[] = [
  { id: '1', title: 'Complete your profile', due: '24 December', done: false },
  { id: '2', title: 'Read the welcome guide', due: '20 December', done: true },
  { id: '3', title: 'Add your team members', due: '28 December', done: false },
  { id: '4', title: 'Register for the next webcast', due: '5 January', done: false },
]
