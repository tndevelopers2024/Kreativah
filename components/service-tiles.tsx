import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import brief from "@/images/post-brief.jpg";
import desk from "@/images/analytics.jpg";
import filming from "@/images/look-the-part.jpg";
import { getService } from "@/lib/services";
import { Icon } from "./icons";
import { GrowBar, Rise } from "./motion";

/* Each tile carries a small picture of the work itself. They are drawings of examples, so screen readers skip them. */

const swatches = ["bg-red", "bg-paper", "bg-black ring-1 ring-inset ring-white/30", "bg-[#f2b705]", "bg-[#22a06b]"];

function BrandVisual() {
  return (
    <div className="flex items-center gap-5">
      <div className="flex">
        {swatches.map((c) => (
          <span key={c} className={`-ml-3 size-12 rounded-full first:ml-0 sm:size-14 ${c}`} />
        ))}
      </div>
      <span className="font-heading text-5xl leading-none">Aa</span>
    </div>
  );
}

const bars = (
  <span className="flex-1">
    <span className="block h-1.5 rounded-full bg-black/10" />
    <span className="mt-1.5 block h-1.5 w-2/3 rounded-full bg-black/10" />
  </span>
);

function SearchVisual() {
  return (
    <div className="text-[0.8125rem] leading-snug font-normal">
      <p className="flex items-center gap-2 rounded-full border border-black/15 px-3 py-2">
        <Icon name="search" className="size-4" /> shop near me
        <span className="-ml-1 h-4 w-px bg-black motion-safe:animate-pulse" />
      </p>
      {[1, 2].map((rank) => (
        <Rise key={rank} delay={0.2 + rank * 0.15} className={`mt-3 flex items-center gap-3 rounded-xl p-3 ${rank === 1 ? "border border-red/30 bg-red/5" : ""}`}>
          <span className={`font-medium ${rank === 1 ? "text-red" : "text-ash"}`}>{rank}.</span>
          {bars}
        </Rise>
      ))}
    </div>
  );
}

function VideoVisual() {
  return (
    <p className="flex font-mono text-[0.6875rem] tracking-[0.08em] text-white">
      <span className="flex items-center gap-2 rounded-full bg-black/50 px-3 py-1.5">
        <span className="size-2 rounded-full bg-red motion-safe:animate-pulse" /> REC
      </span>
    </p>
  );
}

function SocialVisual() {
  return (
    <div className="flex gap-2.5">
      {(["heart", "chat", "send"] as const).map((name, i) => (
        <Rise key={name} delay={0.25 + i * 0.12}>
          <span className="grid size-12 place-items-center rounded-full bg-white text-red">
            <Icon name={name} className="size-5" />
          </span>
        </Rise>
      ))}
    </div>
  );
}

function AdsVisual() {
  return (
    <div className="flex h-24 items-end gap-2">
      {[30, 44, 40, 62, 70, 100].map((height, i) => (
        <span key={i} className="relative w-full max-w-6" style={{ height: `${height}%` }}>
          <GrowBar delay={i * 0.08} className="absolute inset-0 rounded-t bg-red" />
        </span>
      ))}
    </div>
  );
}

function ChatVisual() {
  return (
    <div className="flex flex-col gap-2 text-[0.8125rem] leading-snug font-normal">
      <Rise delay={0.25} className="self-start rounded-2xl rounded-bl-none bg-white px-3.5 py-2">Is it in stock?</Rise>
      <Rise delay={0.7} className="self-end rounded-2xl rounded-br-none bg-red px-3.5 py-2 text-white">Yes, order here.</Rise>
    </div>
  );
}

function BrowserVisual() {
  return (
    <div className="-mr-5 overflow-hidden rounded-tl-xl border-t border-l border-black/15 sm:-mr-6 sm:-mb-6 sm:w-1/2 sm:self-stretch">
      <p className="flex items-center gap-1.5 px-3 py-2 text-[0.6875rem] font-normal text-ash">
        <span className="size-2 rounded-full bg-black/20" />
        <span className="size-2 rounded-full bg-black/20" />
        <span className="size-2 rounded-full bg-black/20" />
        <span className="ml-2 h-1.5 flex-1 rounded-full bg-black/10" />
      </p>
      <div className="relative h-full min-h-36">
        <Image src={desk} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 24vw, 90vw" className="object-cover" />
      </div>
    </div>
  );
}

const tones = {
  black: "bg-black text-white",
  red: "bg-red text-white",
  white: "bg-white text-black ring-1 ring-inset ring-black/10",
  mist: "bg-mist text-black",
  photo: "bg-black text-white",
};

type Tile = {
  slug: string;
  /** A few words under the name. */
  line: string;
  tone: keyof typeof tones;
  visual?: React.ReactNode;
  photo?: { src: StaticImageData; position: string };
  /** Size in the grid. */
  span?: string;
  wide?: boolean;
};

// The order fills the grid without gaps, at two columns and at four.
const tiles: Tile[] = [
  { slug: "branding-strategy", line: "Names, logos and guidelines.", tone: "black", visual: <BrandVisual />, span: "sm:col-span-2" },
  { slug: "seo-ai-search", line: "Get found on Google and AI.", tone: "white", visual: <SearchVisual />, span: "sm:row-span-2" },
  { slug: "video-photo-production", line: "Films, reels and product shoots.", tone: "photo", visual: <VideoVisual />, photo: { src: filming, position: "object-[39%_center]" }, span: "min-h-[18rem] sm:row-span-2" },
  { slug: "social-media-marketing", line: "Posts, reels and community.", tone: "red", visual: <SocialVisual /> },
  { slug: "paid-advertising", line: "Google, Meta and YouTube ads.", tone: "white", visual: <AdsVisual /> },
  { slug: "website-app-development", line: "Sites, online stores and apps.", tone: "white", visual: <BrowserVisual />, span: "sm:col-span-2", wide: true },
  { slug: "content-email-whatsapp", line: "Copy, email and WhatsApp.", tone: "mist", visual: <ChatVisual /> },
  { slug: "graphic-design", line: "Creatives, brochures and hoardings.", tone: "photo", photo: { src: brief, position: "object-[center_30%]" }, span: "min-h-[12rem]" },
];

/** One tile for each service. */
export function ServiceTiles() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:auto-rows-[minmax(12rem,auto)] lg:grid-cols-4">
      {tiles.map((t, i) => {
        const service = getService(t.slug);
        if (!service) return null;
        return (
          <Rise as="li" key={t.slug} delay={(i % 3) * 0.08} className={`flex flex-col ${t.span ?? ""}`}>
            <Link
              href={`/services/${t.slug}`}
              className={`relative isolate flex flex-1 flex-col justify-between gap-6 overflow-hidden rounded-3xl p-5 sm:p-6 ${tones[t.tone]} ${t.wide ? "sm:flex-row-reverse" : ""}`}
            >
              {t.photo && (
                <>
                  <Image src={t.photo.src} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className={`-z-20 object-cover ${t.photo.position}`} />
                  <span aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/60 to-black/5" />
                </>
              )}
              {t.wide ? t.visual : <div aria-hidden>{t.visual}</div>}
              <div className={t.wide ? "sm:flex-1 sm:self-end" : undefined}>
                <h3 className="font-heading text-[1.3125rem] leading-[1.2]">{service.name}</h3>
                <p className="mt-1.5 text-[0.8125rem] leading-[1.5] font-normal opacity-80">{t.line}</p>
              </div>
            </Link>
          </Rise>
        );
      })}
    </ul>
  );
}
