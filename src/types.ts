export interface User {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  bio?: string;
  followers: string;
  following: string;
  likes: string;
  verified?: boolean;
  isFollowing?: boolean;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  image: string;
  images?: string[];
  author: User;
  likes: string;
  comments: number;
  stars?: string;
  tags: string[];
  timestamp: string;
  location?: string;
  distance?: string;
}

export interface Comment {
  id: string;
  author: User;
  content: string;
  timestamp: string;
  likes: number;
  replies?: Comment[];
  isAuthor?: boolean;
}
