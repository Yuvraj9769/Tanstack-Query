import { CheckCircle2 } from "lucide-react"

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="rounded-full bg-muted p-4 mb-4">
        <CheckCircle2 className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">No todos yet</h3>
      <p className="text-muted-foreground max-w-sm">
        Create your first todo to get started. Stay organized and track your tasks efficiently.
      </p>
    </div>
  )
}
