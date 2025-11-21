"use client";

import type React from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import RegisterFormValues from "@/types/user/userSignupForm";
import { useRegister } from "@/hooks/useRegister";

export default function RegisterPage() {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<RegisterFormValues>();

  const { mutateAsync, isPending } = useRegister();

  const handleRegisterUser: SubmitHandler<RegisterFormValues> = async (
    data
  ) => {
    try {
      await mutateAsync(data);
    } catch (error: unknown) {
      if (
        (error as any)?.message === "User with this email already exists" ||
        (error as any)?.response?.data?.message ===
          "User with this email already exists"
      ) {
        reset();
      }

      return;
    }
  };

  return (
    <div className="container mx-auto max-w-md px-4 py-16">
      <Card className="p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Create account
          </h1>
          <p className="text-muted-foreground">
            Sign up to start managing your todos
          </p>
        </div>

        <form onSubmit={handleSubmit(handleRegisterUser)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
              required
            />
            {errors?.email && (
              <p className="text-red-500 text-sm">{errors?.email?.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
              required
            />

            {errors?.password && (
              <p className="text-red-500 text-sm">
                {errors?.password?.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              {...register("confirmPassword", {
                required: "Confirm your password",
                validate: (value) =>
                  value === watch("password") || "Passwords do not match",
              })}
              required
            />
            {errors?.confirmPassword && (
              <p className="text-red-500 text-sm">
                {errors?.confirmPassword?.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full cursor-pointer"
            disabled={isPending}
          >
            {isPending ? "Creating account..." : "Create account"}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm">
          <span className="text-muted-foreground">
            Already have an account?{" "}
          </span>
          <Link
            href="/login"
            className="text-primary hover:underline font-semibold"
          >
            Sign in
          </Link>
        </div>
      </Card>
    </div>
  );
}
