"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import { mockTodos } from "@/lib/mock-data"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, CheckCircle2, Circle, Calendar } from "lucide-react"

export default function TodoDetailPage() {
  const params = useParams()
  const todoId = params.id as string
  const todo = mockTodos.find((t) => t.id === todoId)

  if (!todo) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <Link href="/">
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Todos
          </Button>
        </Link>
        <Card className="p-8 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Todo not found</h1>
          <p className="text-muted-foreground">The todo you're looking for doesn't exist.</p>
        </Card>
      </div>
    )
  }

  const priorityColor = {
    low: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    high: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  }

  const statusIcon =
    todo.status === "completed" ? (
      <CheckCircle2 className="h-6 w-6 text-green-500" />
    ) : (
      <Circle className="h-6 w-6 text-muted-foreground" />
    )

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <Link href="/">
        <Button variant="ghost" size="sm" className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Todos
        </Button>
      </Link>

      <Card className="p-8">
        <div className="flex gap-4 mb-6">
          <div className="flex-shrink-0">{statusIcon}</div>
          <div className="flex-1">
            <h1
              className={`text-3xl font-bold text-foreground mb-2 ${
                todo.status === "completed" ? "line-through text-muted-foreground" : ""
              }`}
            >
              {todo.title}
            </h1>
            <div className="flex gap-2 flex-wrap">
              <Badge variant="secondary" className={priorityColor[todo.priority]}>
                {todo.priority} priority
              </Badge>
              <Badge variant="outline">{todo.status === "completed" ? "Completed" : "Pending"}</Badge>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6 mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-3">Description</h2>
          <p className="text-foreground leading-relaxed whitespace-pre-wrap">{todo.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-border pt-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-semibold text-foreground">Created</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {todo.createdAt.toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-semibold text-foreground">Last Updated</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {todo.updatedAt.toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>

        <div className="border-t border-border mt-6 pt-6">
          <p className="text-xs text-muted-foreground">
            TODO: Integrate with Supabase to enable editing and updating todos
          </p>
        </div>
      </Card>
    </div>
  )
}
