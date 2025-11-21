export interface Todo {
  id: string
  title: string
  description: string
  status: "pending" | "completed"
  priority: "low" | "medium" | "high"
  createdAt: Date
  updatedAt: Date
}

export interface User {
  id: string
  email: string
  name: string
  createdAt: Date
}
