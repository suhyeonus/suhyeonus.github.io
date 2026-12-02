import Container from "@/app/_components/container";
import { HeroPost } from "@/app/_components/hero-post";
import { Hero } from "@/app/_components/hero";
import { MoreStories } from "@/app/_components/more-stories";
import { getAllPosts } from "@/lib/api";

export default function Index() {
  const allPosts = getAllPosts();

  const heroPost = allPosts[0];

  const morePosts = allPosts.slice(1);

  return (
    <main>
      <Hero />
      <Container>
        <div id="posts" className="scroll-mt-14 pt-16 md:pt-24" />
        <HeroPost
          title={heroPost.title}
          coverImage={heroPost.coverImage}
          date={heroPost.date}
          readingMinutes={heroPost.readingMinutes}
          slug={heroPost.slug}
          excerpt={heroPost.excerpt}
        />
        {morePosts.length > 0 && <MoreStories posts={morePosts} />}
      </Container>
    </main>
  );
}
