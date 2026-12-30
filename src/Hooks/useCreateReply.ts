import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import axiosInstance from "../Axios/axiosInstance";
import { invalidateCommentQueries } from "./commentQueryUtils";

interface ReplyValues {
  content: string;
}

export default function useCreateReply(
  postId: string | undefined,
  commentId: string | undefined,
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ content }: ReplyValues) => {
      const formData = new FormData();
      formData.append("content", content);
      return axiosInstance.post(
        `/posts/${postId}/comments/${commentId}/replies`,
        formData,
      );
    },
    onSuccess: () => {
      invalidateCommentQueries(queryClient);
      toast.success("Reply created");
    },
    onError: () => toast.error("Failed to create reply"),
  });
}
