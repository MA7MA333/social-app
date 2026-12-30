import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Axios/axiosInstance";

export default function usePostComments(id: string | undefined) {
  return useQuery({
    queryKey: ["allComments", id],
    queryFn: () => axiosInstance.get(`/posts/${id}/comments?page=1&limit=10`),
    select: (response) => response?.data?.data?.comments,
    enabled: Boolean(id),
  });
}
