import Container from "@/app/_components/container";
import { Hero } from "@/app/_components/hero";
import { HomePosts } from "@/app/_components/home-posts";
import { getAllPosts } from "@/lib/api";

export default function Index() {
  return (
    <main>
      <Hero />
      <Container>
        <HomePosts posts={getAllPosts()} />
      </Container>
    </main>
  );
}
