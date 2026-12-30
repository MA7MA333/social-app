import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import axiosInstance from "../Axios/axiosInstance";

export default function useTogglePostBookmark(
  postId: string,
  isBookmarked: boolean,
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => axiosInstance.put(`/posts/${postId}/bookmark`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getAllPosts"] });
      queryClient.invalidateQueries({ queryKey: ["details"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
      queryClient.invalidateQueries({ queryKey: ["bookmarks"] });
      queryClient.invalidateQueries({ queryKey: ["getMyProfile"] });
      toast.success(isBookmarked ? "unSave Post" : "Save Post");
    },
    onError: () => toast.error("Failed to update bookmark"),
  });
}
