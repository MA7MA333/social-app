import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Axios/axiosInstance";

interface NotificationUser {
  name: string;
  photo?: string;
}

export interface NotificationItem {
  _id: string;
  message?: string;
  type?: string;
  isRead?: boolean;
  read?: boolean;
  createdAt?: string;
  actor?: NotificationUser;
  sender?: NotificationUser;
}

export default function useNotifications() {
  return useQuery({
    queryFn: () =>
      axiosInstance.get("/notifications?unread=false&page=1&limit=10"),
    queryKey: ["notifications"],
    select: (response): NotificationItem[] => response.data.data.notifications,
  });
}
