export interface SharedPostType {
  _id: string;
  body?: string;
  image?: string;
  user: User;
}

export interface PostType {
  _id: string;
  body: string;
  image: string;
  privacy: string;
  user: User;
  sharedPost: SharedPostType | null;
  likes: string[];
  createdAt: string;
  commentsCount: number;
  topComment: TopComment;
  sharesCount: number;
  likesCount: number;
  isShare: boolean;
  id: string;
  bookmarked: boolean;
}

export interface User {
  _id: string;
  name: string;
  username: string;
  photo: string;
}

export interface TopComment {
  _id: string;
  content: string;
  image?: string;
  commentCreator: CommentCreator;
  post: string;
  parentComment: string | CommentParentReference | null;
  likes: string[];
  createdAt: string;
  repliesCount?: number;
}

export interface CommentCreator {
  _id: string;
  name: string;
  username: string;
  photo: string;
}

export interface CommentParentReference {
  _id: string;
}

export interface PostLiker {
  _id?: string;
  name?: string;
  username?: string;
  photo?: string;
  user?: PostLiker;
}

export type PostLikerValue = string | PostLiker;

export interface PostLikesResponse {
  data?: {
    likes?: PostLikerValue[];
    users?: PostLikerValue[];
  };
}
