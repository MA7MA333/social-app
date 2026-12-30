import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Axios/axiosInstance";
import type { User } from "../Types/Post.Type";

export interface SuggestedUser extends User {
  followersCount?: number;
}

export default function useFollowSuggestion() {
  return useQuery({
    queryFn: () => axiosInstance.get("/users/suggestions?limit=20"),
    queryKey: ["getMyFollow"],
    select: (response): SuggestedUser[] => response.data.data.suggestions,
  });
}
