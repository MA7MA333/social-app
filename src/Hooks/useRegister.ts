import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../Axios/axiosInstance";

interface RegisterValues {
  name: string;
  username: string;
  email: string;
  dateOfBirth: string;
  gender: "male" | "female";
  password: string;
  rePassword: string;
}

export default function useRegister() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (values: RegisterValues) =>
      axiosInstance.post("/users/signup", values),
    onSuccess: ({ data }) => {
      toast.success(data.message, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
      navigate("/login");
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ?? "Failed to create account",
          {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            draggable: true,
            progress: undefined,
            theme: "light",
          },
        );
        return;
      }
      toast.error(
        error instanceof Error ? error.message : "Failed to create account",
      );
    },
  });
}
