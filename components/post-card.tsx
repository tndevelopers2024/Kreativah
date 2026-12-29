import Image from "next/image";
import Link from "next/link";
import { minutes, type Post } from "@/lib/posts";

/** What a post is about and how long it takes to read. */
export function PostFacts({ post, className = "" }: { post: Post; className?: string }) {
  return (
    <span className={`flex flex-wrap gap-x-3.5 text-[0.8125rem] text-ash ${className}`}>
      <span className="text-red">{post.topic}</span>
      <span>{minutes(post)} min read</span>
    </span>
  );
}

/**
 * A blog post in a list. Phones and small tablets show a small photo beside the title.
 * On the blog itself, `preview` adds the topic and gives the start of the article in place of its summary.
 */
export function PostCard({ post, preview = false, shape = "" }: { post: Post; preview?: boolean; /** Classes for the photo, on wide screens. */ shape?: string }) {
  return (
    <Link href={`/blog/${post.slug}`} className="grid content-start gap-5 max-md:grid-cols-[7rem_1fr] max-md:items-center max-md:gap-4 sm:max-md:grid-cols-[14rem_1fr] sm:max-md:gap-7">
      <span className={`relative block aspect-[4/3] overflow-hidden rounded-2xl max-sm:aspect-square ${shape}`}>
        <Image src={post.photo} alt="" fill placeholder="blur" sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
      </span>
      <span className="block">
        {preview ? <PostFacts post={post} /> : <span className="block text-[0.8125rem] text-ash">{minutes(post)} min read</span>}
        <span className="mt-2 block font-heading text-[1.375rem] leading-[1.2] text-balance max-sm:mt-1 max-sm:text-[1.1875rem]">{post.title}</span>
        <span className={`t-text mt-3 max-w-[46ch] max-sm:mt-1.5 max-sm:!leading-[1.55] ${preview ? "line-clamp-3 max-sm:line-clamp-2" : "block max-sm:line-clamp-3"}`}>{preview ? post.intro[0] : post.summary}</span>
      </span>
    </Link>
  );
}
