"use client"

import Link from "next/link"
import type { Todo } from "@/types"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Circle } from "lucide-react"

interface TodoCardProps {
  todo: Todo
}

export function TodoCard({ todo }: TodoCardProps) {
  const priorityColor = {
    low: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    high: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  }

  const statusIcon =
    todo.status === "completed" ? (
      <CheckCircle2 className="h-5 w-5 text-green-500" />
    ) : (
      <Circle className="h-5 w-5 text-muted-foreground" />
    )

  return (
    <Link href={`/todo/${todo.id}`}>
      <Card className="group cursor-pointer transition-all hover:shadow-md hover:border-primary/50 p-4">
        <div className="flex gap-3">
          <div className="flex-shrink-0 pt-1">{statusIcon}</div>
          <div className="flex-1 min-w-0">
            <h3
              className={`font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 ${
                todo.status === "completed" ? "line-through text-muted-foreground" : ""
              }`}
            >
              {todo.title}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{todo.description}</p>
            <div className="flex gap-2 mt-3 flex-wrap">
              <Badge variant="secondary" className={priorityColor[todo.priority]}>
                {todo.priority}
              </Badge>
              <Badge variant="outline">{todo.status === "completed" ? "Done" : "Pending"}</Badge>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  )
}
