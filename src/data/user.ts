export interface User {
  name: string
  email: string
  imageUrl?: string
}

export const CURRENT_USER: User = {
  name: 'Alex Morgan',
  email: 'alex.morgan@example.com',
}
