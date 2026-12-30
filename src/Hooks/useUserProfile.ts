import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Axios/axiosInstance";

export default function useUserProfile(userId: string | undefined) {
  return useQuery({
    queryKey: ["userProfile", userId],
    queryFn: () => axiosInstance.get(`/users/${userId}/profile`),
    select: (response) => {
      const data = response?.data?.data;
      return data?.user ?? data?.profile ?? data;
    },
    enabled: Boolean(userId),
  });
}
