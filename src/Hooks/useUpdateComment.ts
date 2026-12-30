import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import axiosInstance from "../Axios/axiosInstance";
import { invalidateCommentQueries } from "./commentQueryUtils";

interface CommentValues {
  content: string;
}

export default function useUpdateComment(
  postId: string | undefined,
  commentId: string | undefined,
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ content }: CommentValues) => {
      const formData = new FormData();
      formData.append("content", content);
      return axiosInstance.put(
        `/posts/${postId}/comments/${commentId}`,
        formData,
      );
    },
    onSuccess: () => {
      invalidateCommentQueries(queryClient);
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
      toast.success("Comment updated");
    },
    onError: () => toast.error("Failed to update comment"),
  });
}
