import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import axiosInstance from "../Axios/axiosInstance";

export default function useCreatePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (formData: FormData) => axiosInstance.post("/posts", formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getAllPosts"] });
      queryClient.invalidateQueries({ queryKey: ["getMyProfile"] });
      toast.success("Post Created", {
        position: "top-right",
        closeOnClick: true,
        autoClose: 1000,
      });
    },
    onError: () => {
      toast.error("Post Failed To Create", {
        position: "top-right",
        closeOnClick: true,
        autoClose: 1000,
      });
    },
  });
}
