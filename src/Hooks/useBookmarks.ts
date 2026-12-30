import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Axios/axiosInstance";
import type { PostType } from "../Types/Post.Type";

type BookmarkValue =
  | PostType
  | BookmarkRecord
  | string
  | BookmarkValue[]
  | null
  | undefined;

interface BookmarkRecord {
  [key: string]: BookmarkValue;
  data?: BookmarkValue;
  posts?: BookmarkValue;
  bookmarks?: BookmarkValue;
  savedPosts?: BookmarkValue;
  bookmarkedPosts?: BookmarkValue;
  items?: BookmarkValue;
  post?: BookmarkValue;
  postId?: string;
  post_id?: string;
  postID?: string;
  id?: string;
  _id?: string;
}

interface PostResponse {
  data?: {
    post?: BookmarkValue;
  };
}

const isBookmarkRecord = (value: BookmarkValue): value is BookmarkRecord =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export default function useBookmarks(enabled = true) {
  return useQuery({
    queryKey: ["bookmarks"],
    queryFn: async () => {
      const response =
        await axiosInstance.get<BookmarkRecord>("/users/bookmarks");
      const body = response.data;
      const data = body?.data ?? body;

      const findPostArray = (value: BookmarkValue): BookmarkValue[] => {
        if (Array.isArray(value)) return value;
        if (!isBookmarkRecord(value)) return [];

        for (const key of [
          "posts",
          "bookmarks",
          "savedPosts",
          "bookmarkedPosts",
          "items",
          "data",
        ]) {
          if (value[key] !== undefined) {
            const found = findPostArray(value[key]);
            if (found.length) return found;
          }
        }

        for (const nestedValue of Object.values(value)) {
          const found = findPostArray(nestedValue);
          if (found.length) return found;
        }
        return [];
      };

      const rawPosts = findPostArray(data);
      if (!rawPosts.length) return [];

      const normalized = await Promise.all(
        rawPosts.map(async (item) => {
          const itemRecord = isBookmarkRecord(item) ? item : undefined;
          const nestedPost = itemRecord?.post;
          if (isBookmarkRecord(nestedPost)) return nestedPost;

          const post = itemRecord
            ? (itemRecord.postId ??
              itemRecord.post_id ??
              itemRecord.postID ??
              itemRecord.post ??
              itemRecord._id)
            : item;

          if (typeof post === "string") {
            try {
              const postResponse = await axiosInstance.get<PostResponse>(
                `/posts/${post}`,
              );
              return postResponse.data?.data?.post;
            } catch {
              return null;
            }
          }

          return isBookmarkRecord(post) ? post : null;
        }),
      );

      return normalized.filter(isBookmarkRecord).map((post) => ({
        ...post,
        id: post.id ?? post._id,
        _id: post._id ?? post.id,
      })) as PostType[];
    },
    enabled,
  });
}
