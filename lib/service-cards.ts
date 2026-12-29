import type { StaticImageData } from "next/image";
import { serviceIcon } from "@/components/icons";
import ads from "@/images/about.jpg";
import search from "@/images/analytics.jpg";
import web from "@/images/banner.jpg";
import content from "@/images/closing.jpg";
import social from "@/images/get-found.jpg";
import design from "@/images/post-brief.jpg";
import tablet from "@/images/how-make.jpg";
import notes from "@/images/how-plan.jpg";
import video from "@/images/look-the-part.jpg";
import camera from "@/images/photoshoot-close.jpg";
import branding from "@/images/planning.jpg";
import calendar from "@/images/post-plan.jpg";
import { getService, type Service } from "./services";

type Look = {
  slug: string;
  /** A few words, for the home page and the small cards. */
  line: string;
  photo: StaticImageData;
  /** The part of the photo to keep when it is cut to a circle. */
  focus: string;
  /** The part to keep when it is the wide photo at the top of the service's own page. */
  wide?: string;
  /** A second photo. It fills the gap that an odd number of cards leaves in "What is included". */
  second?: StaticImageData;
};

const looks: Look[] = [
  { slug: "branding-strategy", line: "Names, logos and guidelines.", photo: branding, focus: "object-center", second: notes },
  { slug: "social-media-marketing", line: "Posts, reels and community.", photo: social, focus: "object-[35%_30%]", wide: "object-[50%_30%]", second: calendar },
  { slug: "paid-advertising", line: "Google, Meta and YouTube ads.", photo: ads, focus: "object-[25%_50%]" },
  { slug: "seo-ai-search", line: "Get found on Google and AI.", photo: search, focus: "object-[50%_35%]" },
  { slug: "website-app-development", line: "Sites, online stores and apps.", photo: web, focus: "object-[60%_50%]" },
  { slug: "video-photo-production", line: "Films, reels and product shoots.", photo: video, focus: "object-[42%_45%]", second: camera },
  { slug: "content-email-whatsapp", line: "Copy, email and WhatsApp.", photo: content, focus: "object-[80%_55%]" },
  { slug: "graphic-design", line: "Creatives, brochures and hoardings.", photo: design, focus: "object-[55%_40%]", second: tablet },
];

export type ServiceCard = Look & { service: Service; icon: (typeof serviceIcon)[string] };

/** Every service with its photo and icon, in the order they are shown. The words for each page are in lib/services.ts. */
export const serviceCards: ServiceCard[] = looks.map((look) => ({ ...look, service: getService(look.slug)!, icon: serviceIcon[look.slug] }));

export const getServiceCard = (slug: string) => serviceCards.find((c) => c.slug === slug);
