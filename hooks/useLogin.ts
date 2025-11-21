"use client";

import { loginUser } from "@/services/userService";
import { userLoginForm } from "@/types/user/userLoginForm";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useLogin() {
  const router = useRouter();

  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: userLoginForm) => await loginUser(data),
    onSuccess: (data) => {
      // setQueryData = temporary instant data (UI update now)
      // invalidateQueries = fetch real data from API when the component needs it

      // Update navbar instantly
      queryClient.setQueryData(["currentUser"], data.user);

      // Refresh everywhere (sidebar, profile, etc)
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });

      toast.success("Logged in successfully!");
      router.push("/");
    },
    onError: (error: unknown) => {
      const errorMessage =
        (error as any)?.response?.data?.message ||
        (error as any)?.message ||
        "Failed to log in. Please try again.";

      toast.error(errorMessage);
    },
  });
}
