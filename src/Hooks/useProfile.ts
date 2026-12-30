import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Axios/axiosInstance";

export default function useProfile() {
  return useQuery({
    queryFn: () => axiosInstance.get("/users/profile-data"),
    queryKey: ["getMyProfile"],
    select: (response) => response?.data?.data?.user,
  });
}
