import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Axios/axiosInstance";

export default function useNavbar(userToken: string | null) {
  return useQuery({
    queryKey: ["unreadNotifications"],
    queryFn: () => axiosInstance.get("/notifications/unread-count"),
    select: (response): number => response.data.data.unreadCount,
    enabled: Boolean(userToken),
  });
}
