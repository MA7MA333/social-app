import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Axios/axiosInstance";
import type { PostLikesResponse } from "../Types/Post.Type";

export default function usePostLikes(postId: string, enabled = true) {
  return useQuery({
    queryKey: ["postLikes", postId],
    queryFn: () =>
      axiosInstance.get<PostLikesResponse>(
        `/posts/${postId}/likes?page=1&limit=50`,
      ),
    select: (response) => {
      const data = response.data?.data;
      return data?.likes ?? data?.users ?? [];
    },
    enabled: enabled && Boolean(postId),
  });
}
