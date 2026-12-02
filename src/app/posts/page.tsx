import { PostsList } from "@/app/_components/posts-list";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Posts",
  alternates: { canonical: "/posts/" },
};

export default function Posts() {
  return <PostsList page={1} />;
}
