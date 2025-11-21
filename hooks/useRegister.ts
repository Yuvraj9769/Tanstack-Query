"use client";

import { registerUser } from "@/services/userService";
import RegisterFormValues from "@/types/user-signup/userSignupForm";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useRegister() {
  const router = useRouter();

  return useMutation({
    mutationFn: async (data: RegisterFormValues) => await registerUser(data),
    onSuccess: () => {
      toast.success("Account created successfully!");
      router.push("/login");
    },
    onError: (error: unknown) => {
      const errorMessage =
        (error as any)?.response?.data?.message ||
        (error as any)?.message ||
        "Failed to create account. Please try again.";
      toast.error(errorMessage);
    },
  });
}
