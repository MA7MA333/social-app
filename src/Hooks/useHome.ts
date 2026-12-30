import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Axios/axiosInstance";

export default function useHome() {
  return useQuery({
    queryKey: ["getAllPosts"],
    queryFn: () => axiosInstance.get("/posts"),
    select: (data) => data?.data?.data?.posts,
  });
}
