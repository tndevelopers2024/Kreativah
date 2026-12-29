import { posts } from "@/lib/posts";
import { PillLink } from "./button";
import { Lead } from "./lead";
import { Deal, Rise } from "./motion";
import { PostCard } from "./post-card";

/** The first three posts from lib/posts.ts, and the way to the rest. */
export function FromBlog() {
  return (
    <section aria-labelledby="blog">
      <div className="wrap section-y">
        <div className="text-center">
          <Rise><h2 id="blog" className="t-section">
            From the <span className="text-red">blog</span>
          </h2></Rise>
          <Lead className="mx-auto">Short, practical notes for business owners. Things you can try yourself before you hire anyone.</Lead>
        </div>
        <ul className="mt-12 grid gap-x-6 gap-y-12 max-md:gap-y-6 max-sm:mt-8 max-sm:gap-y-5 md:grid-cols-3">
          {posts.slice(0, 3).map((p, i) => (
            <Deal key={p.slug} index={i}><PostCard post={p} /></Deal>
          ))}
        </ul>
        <Rise className="mt-12 flex justify-center max-sm:mt-8">
          <PillLink href="/blog">Read all posts</PillLink>
        </Rise>
      </div>
    </section>
  );
}
