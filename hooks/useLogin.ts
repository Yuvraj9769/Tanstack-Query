"use client";

import { loginUser } from "@/services/userService";
import { userLoginForm } from "@/types/user-login/userLoginForm";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useLogin() {
  const router = useRouter();

  return useMutation({
    mutationFn: async (data: userLoginForm) => await loginUser(data),
    onSuccess: () => {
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
