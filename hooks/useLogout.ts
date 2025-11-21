"use client";

import { logoutUser } from "@/services/userService";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useLogout() {
  const router = useRouter();

  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      return await logoutUser();
    },
    onSuccess: () => {
      // remove user instantly. Set user data as null.
      queryClient.setQueryData(["currentUser"], null);

      // ensure fresh refetch
      //“Mark the data as outdated.
      // If a component needs it → refetch.
      // If not → wait until someone needs it.”
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });

      toast.success("Logged out successfully!");
      router.push("/login");
    },
    onError: (error: unknown) => {
      const errorMessage =
        (error as any)?.response?.data?.message ||
        (error as any)?.message ||
        "Failed to log out. Please try again.";

      toast.error(errorMessage);
    },
  });
}
