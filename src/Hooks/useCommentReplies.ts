import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Axios/axiosInstance";
import type { AllCommentsType } from "../Types/AllComments.Type";

export default function useCommentReplies(
  postId: string | undefined,
  commentId: string | undefined,
  enabled: boolean,
) {
  return useQuery({
    queryKey: ["commentReplies", postId, commentId],
    queryFn: () =>
      axiosInstance.get(
        `/posts/${postId}/comments/${commentId}/replies?page=1&limit=10`,
      ),
    select: (response): AllCommentsType[] => response.data.data.replies,
    enabled: enabled && Boolean(postId) && Boolean(commentId),
  });
}
