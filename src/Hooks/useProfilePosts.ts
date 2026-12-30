import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Axios/axiosInstance";

export default function useProfilePosts(userId: string | undefined) {
  return useQuery({
    queryFn: () => axiosInstance.get(`/users/${userId}/posts`),
    queryKey: ["userPosts", userId],
    select: (response) => response.data.data.posts,
    enabled: Boolean(userId),
  });
}
