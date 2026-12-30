import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import axiosInstance from "../Axios/axiosInstance";
import { invalidateCommentQueries } from "./commentQueryUtils";

export default function useToggleCommentLike(
  postId: string | undefined,
  commentId: string | undefined,
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () =>
      axiosInstance.put(`/posts/${postId}/comments/${commentId}/like`),
    onSuccess: () => {
      invalidateCommentQueries(queryClient);
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
    },
    onError: () => toast.error("Failed to update comment like"),
  });
}
