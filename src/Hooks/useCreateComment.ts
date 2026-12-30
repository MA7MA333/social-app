import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import axiosInstance from "../Axios/axiosInstance";

export default function useCreateComment(postId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (formData: FormData) =>
      axiosInstance.post(`/posts/${postId}/comments`, formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getAllPosts"] });
      queryClient.invalidateQueries({ queryKey: ["allComments"] });
      queryClient.invalidateQueries({ queryKey: ["details"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
      toast.success("Comment Created", {
        position: "top-right",
        closeOnClick: true,
        autoClose: 1000,
      });
    },
    onError: () => {
      toast.error("Comment Failed To Create", {
        position: "top-right",
        closeOnClick: true,
        autoClose: 1000,
      });
    },
  });
}
