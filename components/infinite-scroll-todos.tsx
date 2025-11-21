"use client"

import { useEffect, useRef, useCallback, useState } from "react"
import type { Todo } from "@/types"
import { TodoCard } from "./todo-card"
import { Loader2 } from "lucide-react"

interface InfiniteScrollTodosProps {
  todos: Todo[]
  itemsPerPage?: number
}

export function InfiniteScrollTodos({ todos, itemsPerPage = 5 }: InfiniteScrollTodosProps) {
  const [displayedTodos, setDisplayedTodos] = useState<Todo[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const observerTarget = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setDisplayedTodos(todos.slice(0, itemsPerPage))
  }, [todos, itemsPerPage])

  const loadMore = useCallback(() => {
    setIsLoading(true)
    // Simulate network delay
    setTimeout(() => {
      setDisplayedTodos((prev) => {
        const nextIndex = prev.length + itemsPerPage
        return todos.slice(0, Math.min(nextIndex, todos.length))
      })
      setIsLoading(false)
    }, 500)
  }, [todos, itemsPerPage])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading && displayedTodos.length < todos.length) {
          loadMore()
        }
      },
      { threshold: 0.1 },
    )

    if (observerTarget.current) {
      observer.observe(observerTarget.current)
    }

    return () => observer.disconnect()
  }, [isLoading, displayedTodos.length, todos.length, loadMore])

  return (
    <div className="space-y-4">
      {displayedTodos.map((todo) => (
        <TodoCard key={todo.id} todo={todo} />
      ))}

      {displayedTodos.length < todos.length && (
        <div ref={observerTarget} className="flex justify-center py-8">
          {isLoading && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Loading more todos...</span>
            </div>
          )}
        </div>
      )}

      {displayedTodos.length === todos.length && todos.length > 0 && (
        <div className="text-center py-8 text-muted-foreground">No more todos to load</div>
      )}
    </div>
  )
}
