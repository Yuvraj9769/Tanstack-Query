"use client";

import { logoutUser } from "@/services/userService";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useLogout() {
  const router = useRouter();

  return useMutation({
    mutationFn: async () => {
      return await logoutUser();
    },
    onSuccess: () => {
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
