import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import axiosInstance from "../Axios/axiosInstance";
import { invalidateCommentQueries } from "./commentQueryUtils";

export default function useDeleteComment(
  postId: string | undefined,
  commentId: string | undefined,
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () =>
      axiosInstance.delete(`/posts/${postId}/comments/${commentId}`),
    onSuccess: () => {
      invalidateCommentQueries(queryClient);
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
      toast.success("Comment deleted");
    },
    onError: () => toast.error("Failed to delete comment"),
  });
}
