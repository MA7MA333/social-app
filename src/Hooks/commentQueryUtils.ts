import type { QueryClient } from "@tanstack/react-query";

export function invalidateCommentQueries(queryClient: QueryClient) {
  queryClient.invalidateQueries({ queryKey: ["commentReplies"] });
  queryClient.invalidateQueries({ queryKey: ["getAllPosts"] });
  queryClient.invalidateQueries({ queryKey: ["allComments"] });
  queryClient.invalidateQueries({ queryKey: ["details"] });
}
