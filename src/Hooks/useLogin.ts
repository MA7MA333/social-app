import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../Axios/axiosInstance";
import { UserContext } from "../Context/UserContext";

interface LoginValues {
  email: string;
  password: string;
}

export default function useLogin() {
  const { setUserToken } = useContext(UserContext);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (values: LoginValues) =>
      axiosInstance.post("/users/signin", values),
    onSuccess: ({ data }) => {
      setUserToken(data.data.token);
      localStorage.setItem("userToken", data.data.token);
      toast.success(data.message, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
      navigate("/");
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message ?? "Failed to sign in", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          draggable: true,
          progress: undefined,
          theme: "light",
        });
        return;
      }
      toast.error(error instanceof Error ? error.message : "Failed to sign in");
    },
  });
}
