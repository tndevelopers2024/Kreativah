import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Pieces } from "@/components/article";
import { PillLink } from "@/components/button";
import { Contents } from "@/components/contents";
import { Icon } from "@/components/icons";
import { Lead } from "@/components/lead";
import { Deal, DriftPhoto, HomeMotion, Rise } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { PostCard } from "@/components/post-card";
import { QuoteSection } from "@/components/quote-section";
import { ServicePhoto } from "@/components/service-photo";
import { ShareButton } from "@/components/share-button";
import { getPost, minutes, posts } from "@/lib/posts";
import { getServiceCard } from "@/lib/service-cards";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    // What a shared link shows. It replaces the openGraph of the layout, so the name of the site is here again.
    openGraph: { type: "article", siteName: site.name, title: post.title, description: post.summary, publishedTime: post.date, images: post.photo.src },
  };
}

const anchor = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const day = (date: string) => new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const help = getServiceCard(post.service);
  const at = posts.indexOf(post);
  const next = [...posts.slice(at + 1), ...posts.slice(0, at)].slice(0, 3);
  const parts = [...post.sections.map((s) => ({ id: anchor(s.heading), name: s.heading })), { id: "short-version", name: "The short version" }];

  return (
    <HomeMotion>
      {/* Without scripts nothing would bring the hidden parts in. */}
      <noscript><style>{"[data-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}"}</style></noscript>

      <article>
        <PageHero back={{ href: "/blog", label: "All posts" }} title={post.title} lead={post.summary}>
          <p className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[0.875rem] text-ash">
            <span className="text-red">{post.topic}</span>
            <span className="max-sm:hidden">{site.name}</span>
            <time dateTime={post.date}>{day(post.date)}</time>
            <span>{minutes(post)} min read</span>
          </p>
        </PageHero>

        <div className="wrap">
          <DriftPhoto src={post.photo} focus={post.focus} alt="" sizes="(min-width: 1200px) 72rem, 100vw" className="mx-auto aspect-[4/3] max-w-6xl sm:aspect-[2/1]" />
        </div>

        <div className="wrap grid gap-x-10 gap-y-9 pt-9 pb-14 sm:pt-14 lg:grid-cols-[14rem_minmax(0,41rem)] lg:justify-center lg:pt-20 lg:pb-20 xl:grid-cols-[1fr_minmax(0,41rem)_1fr]">
          <aside className="max-lg:hidden">
            <Rise className="sticky top-28"><Contents parts={parts} /></Rise>
          </aside>
          <details className="glass group mx-auto w-full max-w-[41rem] rounded-2xl px-5 lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 font-heading text-[1.125rem] [&::-webkit-details-marker]:hidden">
              In this post
              <span aria-hidden className="text-3xl leading-none text-red transition-transform duration-450 ease-glide group-open:rotate-45">+</span>
            </summary>
            <ol className="border-t border-ink/10 py-2.5">
              {parts.map((p) => <li key={p.id}><a href={`#${p.id}`} className="block py-2 leading-snug">{p.name}</a></li>)}
            </ol>
          </details>

          <div className="mx-auto flex w-full max-w-[41rem] flex-col gap-11 text-[1.0625rem] leading-[1.75] text-ink/75 sm:gap-14 sm:text-[1.125rem]">
            <Rise className="flex flex-col gap-5"><Pieces blocks={post.intro} /></Rise>
            {post.sections.map((s) => (
              <section key={s.heading} id={anchor(s.heading)}>
                <Rise className="flex flex-col gap-5">
                  <h2 className="text-[1.625rem] leading-[1.2] text-ink sm:text-[2rem]">{s.heading}</h2>
                  <Pieces blocks={s.body} />
                </Rise>
              </section>
            ))}

            <section id="short-version">
              <Rise className="glass rounded-3xl p-6 sm:p-9">
                <h2 className="text-[1.5rem] leading-[1.2] text-ink sm:text-[1.75rem]">The short version</h2>
                <ul className="mt-5 flex flex-col gap-3.5 text-[1rem] leading-[1.6] sm:text-[1.0625rem]">
                  {post.short.map((line) => (
                    <li key={line} className="flex gap-3.5">
                      <span aria-hidden className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-red text-white"><Icon name="tick" className="size-3.5" /></span>
                      {line}
                    </li>
                  ))}
                </ul>
                <div className="mt-7"><ShareButton title={post.title} /></div>
              </Rise>
            </section>

            {help && (
              <Rise className="flex items-center gap-7 max-sm:flex-col max-sm:gap-4 max-sm:text-center">
                <ServicePhoto card={help} size="card" />
                <div>
                  <h2 className="text-[1.5rem] leading-[1.2] text-ink sm:text-[1.75rem]">Want help with this?</h2>
                  <p className="mt-2 mb-5 text-[1rem] leading-[1.6]">{help.service.name}. {help.line}</p>
                  <PillLink href={`/services/${help.slug}`}>See this service</PillLink>
                </div>
              </Rise>
            )}
          </div>
        </div>
      </article>

      <section className="wrap section-y" aria-labelledby="more">
        <div className="text-center">
          <Rise><h2 id="more" className="t-section">Keep <span className="text-red">reading</span></h2></Rise>
          <Lead className="mx-auto">More plain advice for business owners, on getting found, running ads, design and talking to customers.</Lead>
        </div>
        <ul className="mt-12 grid gap-x-6 gap-y-12 max-md:gap-y-6 max-sm:mt-8 max-sm:gap-y-5 md:grid-cols-3">
          {next.map((p, i) => (
            <Deal key={p.slug} index={i}><PostCard post={p} preview /></Deal>
          ))}
        </ul>
      </section>

      <QuoteSection />
    </HomeMotion>
  );
}
