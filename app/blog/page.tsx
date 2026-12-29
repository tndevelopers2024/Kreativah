import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/icons";
import { Deal, HomeMotion, Rise } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { PostCard, PostFacts } from "@/components/post-card";
import { QuoteSection } from "@/components/quote-section";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Plain advice for business owners on getting found, running ads, design, websites and talking to customers.",
};

/** The two photos of the first row are the same height, so the words under them start on one line. */
const firstRow = "md:aspect-auto md:h-[clamp(17rem,31vw,28rem)]";

export default function BlogPage() {
  const [latest, ...rest] = posts;
  return (
    <HomeMotion>
      {/* Without scripts nothing would bring the hidden parts in. */}
      <noscript><style>{"[data-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}"}</style></noscript>

      <PageHero title="The blog" lead="Plain advice for business owners on getting found, running ads, design and talking to customers. Things you can try yourself before you hire anyone." />

      <section className="wrap pb-14 lg:pb-24" aria-labelledby="posts">
        <h2 id="posts" className="sr-only">All posts</h2>
        <ul className="grid gap-x-6 gap-y-14 max-md:gap-y-6 max-sm:gap-y-5 md:grid-cols-12">
          <Rise as="li" className="max-md:mb-4 md:col-span-8">
            <Link href={`/blog/${latest.slug}`} className="block">
              <span className={`relative block aspect-[16/10] overflow-hidden rounded-2xl ${firstRow}`}>
                <Image src={latest.photo} alt="" fill loading="eager" placeholder="blur" sizes="(min-width: 768px) 66vw, 100vw" className={`object-cover ${latest.focus ?? ""}`} />
              </span>
              <span className="mt-5 flex items-start justify-between gap-8">
                <span className="block">
                  <PostFacts post={latest} />
                  <span className="mt-2 block font-heading text-[1.625rem] leading-[1.15] tracking-[-0.02em] text-balance lg:text-[2.25rem]">{latest.title}</span>
                  <span className="t-lead mt-3 line-clamp-3 max-w-[62ch] max-sm:!leading-[1.65]">{latest.intro[0]}</span>
                </span>
                <span aria-hidden className="mt-7 grid size-13 shrink-0 place-items-center rounded-full bg-ink text-xl text-paper max-md:hidden"><Arrow /></span>
              </span>
            </Link>
          </Rise>
          {rest.map((p, i) => (
            <Deal key={p.slug} index={i + 1} className="md:col-span-4"><PostCard post={p} preview shape={i === 0 ? firstRow : ""} /></Deal>
          ))}
        </ul>
      </section>

      <QuoteSection />
    </HomeMotion>
  );
}
