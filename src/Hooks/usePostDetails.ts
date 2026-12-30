import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Axios/axiosInstance";

export default function usePostDetails(id: string | undefined) {
  return useQuery({
    queryKey: ["details", id],
    queryFn: () => axiosInstance.get(`/posts/${id}`),
    select: (response) => response?.data?.data?.post,
    enabled: Boolean(id),
  });
}
