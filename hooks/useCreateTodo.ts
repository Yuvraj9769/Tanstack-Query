import { addTodo } from "@/services/todoService";
import { Todo } from "@/types";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

export function useCreateTodo() {
  return useMutation({
    mutationFn: async (data: Todo) => addTodo(data),
    onSuccess: () => {
      toast.success("Todo created successfully!");
    },
    onError: (error: unknown) => {
      const errorMessage =
        (error as any)?.response?.data?.message ||
        (error as any)?.message ||
        "Failed to create todo. Please try again.";

      toast.error(errorMessage);
    },
  });
}
