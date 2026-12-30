import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import axiosInstance from "../Axios/axiosInstance";

export default function useDeletePost(postId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => axiosInstance.delete(`/posts/${postId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getAllPosts"] });
      queryClient.invalidateQueries({ queryKey: ["details"] });
      toast.success("Post Deleted", {
        position: "top-right",
        closeOnClick: true,
        autoClose: 1000,
      });
    },
    onError: () => {
      toast.error("Post Failed To Deleted", {
        position: "top-right",
        closeOnClick: true,
        autoClose: 1000,
      });
    },
  });
}
