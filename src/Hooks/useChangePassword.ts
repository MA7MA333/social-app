import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import axiosInstance from "../Axios/axiosInstance";

interface ChangePasswordValues {
  password: string;
  newPassword: string;
}

export default function useChangePassword() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: ChangePasswordValues) =>
      axiosInstance.patch("/users/change-password", values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getAllPosts"] });
      toast.success("Change Password Successfully", {
        position: "top-right",
        closeOnClick: true,
        autoClose: 1000,
      });
    },
    onError: () => {
      toast.error("Failed To Change Password", {
        position: "top-right",
        closeOnClick: true,
        autoClose: 1000,
      });
    },
  });
}
