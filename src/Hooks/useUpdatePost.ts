import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import axiosInstance from "../Axios/axiosInstance";

export default function useUpdatePost(postId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (formData: FormData) =>
      axiosInstance.put(`/posts/${postId}`, formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getAllPosts"] });
      queryClient.invalidateQueries({ queryKey: ["details"] });
      toast.success("Post Updated", {
        position: "top-right",
        closeOnClick: true,
        autoClose: 1000,
      });
    },
    onError: () => {
      toast.error("Post Failed To Updated", {
        position: "top-right",
        closeOnClick: true,
        autoClose: 1000,
      });
    },
  });
}
