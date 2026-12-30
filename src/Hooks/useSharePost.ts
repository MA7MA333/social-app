import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import axiosInstance from "../Axios/axiosInstance";

interface SharePostValues {
  body: string;
}

export default function useSharePost(postId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ body }: SharePostValues) =>
      axiosInstance.post(`/posts/${postId}/share`, { body: body.trim() }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getAllPosts"] });
      queryClient.invalidateQueries({ queryKey: ["details"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
      toast.success("Post shared");
    },
    onError: () => toast.error("Failed to share post"),
  });
}
