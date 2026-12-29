import type { StaticImageData } from "next/image";
import { beforeYouRunAds } from "./before-you-run-ads";
import { briefADesigner } from "./brief-a-designer";
import { getFoundNearYou } from "./get-found-near-you";
import { easyToRemember } from "./make-your-business-easy-to-remember";
import { planAMonthOfPosts } from "./plan-a-month-of-posts";
import { prepareForAProductShoot } from "./prepare-for-a-product-shoot";
import { whatAWebsiteNeeds } from "./what-a-small-business-website-needs";
import { messagesPeopleWantToRead } from "./whatsapp-messages-people-want-to-read";

/** A piece of an article. Text may hold **strong words** and [links](/services). */
export type Block =
  | string
  | { list: string[] }
  /** One piece of advice, set larger. */
  | { tip: string }
  /** Something worked out in full, a label and its text on each row. */
  | { example: string; rows: [string, string][]; note?: string }
  | { photo: StaticImageData; alt: string; caption: string };

export type Post = {
  slug: string;
  title: string;
  summary: string;
  /** What it is about, in a word or two. */
  topic: string;
  /** Slug from lib/services.ts, offered at the foot of the post. */
  service: string;
  /** The day it was published, as 2026-12-29. */
  date: string;
  photo: StaticImageData;
  /** The part of the photo to keep when it is cut to a wide one, as an object-* class. */
  focus?: string;
  /** The opening. The blog page shows the start of its first paragraph. */
  intro: string[];
  sections: { heading: string; body: Block[] }[];
  /** The whole article again in a few lines, shown at its end. */
  short: string[];
};

/** Newest first. The home page shows the first three. To add a post, copy one of the files beside this one and list it here. */
export const posts: Post[] = [
  getFoundNearYou,
  beforeYouRunAds,
  briefADesigner,
  planAMonthOfPosts,
  whatAWebsiteNeeds,
  prepareForAProductShoot,
  easyToRemember,
  messagesPeopleWantToRead,
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

/** Counts the words in a text, a list, or anything that holds them. */
const words = (piece: unknown): number =>
  typeof piece === "string" ? piece.split(" ").length : piece instanceof Object ? Object.values(piece).reduce<number>((n, part) => n + words(part), 0) : 0;

/** Whole minutes, at about 200 words a minute. */
export const minutes = ({ intro, sections, short }: Post) => Math.max(1, Math.round(words([intro, sections, short]) / 200));
