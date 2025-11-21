import axiosClient from "@/lib/axiosClient";
import { userLoginForm } from "@/types/user-login/userLoginForm";
import RegisterFormValues from "@/types/user-signup/userSignupForm";

export const registerUser = async (data: RegisterFormValues) => {
  const response = await axiosClient.post("/auth/user/register", data);
  return response?.data;
};

export const loginUser = async (data: userLoginForm) => {
  const response = await axiosClient.post("/auth/user/login", data);
  return response?.data;
};

export const getCurrentUser = async () => {
  const response = await axiosClient.get("/auth/user/get-current-user-data");
  return response?.data?.user;
};

export const logoutUser = async () => {
  const response = await axiosClient.post("/auth/user/logout");
  return response?.data;
};
