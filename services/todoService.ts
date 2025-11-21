import axiosClient from "@/lib/axiosClient";
import { Todo } from "@/types";

export const addTodo = async (data: Todo) => {
  const response = await axiosClient.post("/todos", data);
  return response?.data;
};
