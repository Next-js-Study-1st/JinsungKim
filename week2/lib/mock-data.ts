export type User = {
  username: string;
  profileImage: string;
  bio: string;
};

export type Post = {
  id: string;
  content: string;
  image: string;
  author: string;
  likes: number;
};

export type Comment = {
  id: string;
  postId: string;
  content: string;
};

export const users: User[] = [
  {
    username: "jinsung",
    profileImage: "/images/image1.jpg",
    bio: "App Router 실습 중인 개발자",
  },
  {
    username: "sohee",
    profileImage: "/images/image2.jpg",
    bio: "사진과 카페를 좋아해요",
  },
  {
    username: "minho",
    profileImage: "/images/image3.jpg",
    bio: "프론트엔드와 러닝",
  },
];

export const posts: Post[] = [
  {
    id: "1",
    content: "바다가 너무 이뻤던 하루!",
    image: "/images/image1.jpg",
    author: "jinsung",
    likes: 120,
  },
  {
    id: "2",
    content: "사진 찍기 좋아하는 사람.",
    image: "/images/image2.jpg",
    author: "minho",
    likes: 88,
  },
  {
    id: "3",
    content: "필름 카메라로 찍은 사진.",
    image: "/images/image3.jpg",
    author: "sohee",
    likes: 213,
  },
];

export const comments: Comment[] = [
  { id: "c1", postId: "1", content: "바다 너무 이쁘다!" },
  { id: "c2", postId: "1", content: "여기 어디에요?" },
  { id: "c3", postId: "2", content: "하늘이 정말 이쁘네요" },
  { id: "c4", postId: "3", content: "카메라 정보 공유해주세요!" },
];
