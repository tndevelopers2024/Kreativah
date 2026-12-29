import type { StaticImageData } from "next/image";
import type { IconName } from "@/components/icons";
import found from "@/images/get-found.jpg";
import looks from "@/images/look-the-part.jpg";
import shop from "@/images/post-ads-new.jpg";

type Aim = {
  icon: IconName;
  t: string;
  d: string;
  photo: StaticImageData;
  /** The part of the photo to keep in view. */
  focus: string;
  /** The services that work towards it: slugs from lib/services.ts. */
  services: string[];
};

/** What the work is for, shown on the home page and the About page. */
export const aims: Aim[] = [
  { icon: "search", t: "Get found", d: "On Google, Maps and social media.", photo: found, focus: "object-[40%_30%]", services: ["seo-ai-search", "social-media-marketing"] },
  { icon: "pen", t: "Look worth choosing", d: "Brand, website and pictures that match.", photo: looks, focus: "object-[42%_45%]", services: ["branding-strategy", "graphic-design", "video-photo-production"] },
  { icon: "chat", t: "Hear from customers", d: "Calls, messages and orders.", photo: shop, focus: "object-[20%_50%]", services: ["website-app-development", "paid-advertising", "content-email-whatsapp"] },
];
