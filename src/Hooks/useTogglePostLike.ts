import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import axiosInstance from "../Axios/axiosInstance";

export default function useTogglePostLike(postId: string, isLiked: boolean) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => axiosInstance.put(`/posts/${postId}/like`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getAllPosts"] });
      queryClient.invalidateQueries({ queryKey: ["details"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
      toast.success(isLiked ? "unLike Post" : "Like Post");
    },
  });
}
