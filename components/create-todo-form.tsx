"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { Todo } from "@/types";

export function CreateTodoForm() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<Todo>();

  const handleAddTodo: SubmitHandler<Todo> = async (data) => {
    console.log("New Todo Data: ", data);
  };

  return (
    <Card className="p-6 mb-8 border border-border bg-card">
      <h2 className="text-xl font-semibold text-foreground mb-4">
        Create New Todo
      </h2>

      <form onSubmit={handleSubmit(handleAddTodo)} className="space-y-4">
        {/* Title Input */}
        <div className="space-y-2">
          <label
            htmlFor="title"
            className="block text-sm font-medium text-foreground mb-2"
          >
            Title <span className="text-red-500">*</span>
          </label>
          <Input
            id="title"
            {...register("title", {
              required: "Title is required",
              validate: (value) => {
                return value.trim().length > 0 || "Title cannot be empty";
              },
            })}
            placeholder="Enter todo title..."
            className="w-full"
          />

          {errors?.title && (
            <p className="text-red-500 text-sm">{errors?.title?.message}</p>
          )}
        </div>

        {/* Description Input */}
        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-foreground mb-2"
          >
            Description
          </label>
          <Textarea
            id="description"
            placeholder="Enter todo description (optional)..."
            {...register("description")}
            className="w-full min-h-24"
          />
        </div>

        {/* Priority Select */}
        <div>
          <label
            htmlFor="priority"
            className="block text-sm font-medium text-foreground mb-2"
          >
            Priority
          </label>
          <Controller
            name="priority"
            control={control}
            render={({ field }) => (
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </div>

        {/* Submit Button */}
        <Button type="submit" className="w-full cursor-pointer">
          Create Todo
        </Button>
      </form>
    </Card>
  );
}
