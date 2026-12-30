import type { CommentParentReference } from "./Post.Type";

export interface AllCommentsType {
  _id: string;
  content: string;
  image?: string;
  commentCreator: CommentCreator;
  Post: string;
  ParentComment: string | CommentParentReference | null;
  likes: string[];
  createdAt: string;
  repliesCount: number;
}

export interface CommentCreator {
  _id: string;
  name: string;
  username: string;
  photo: string;
}
