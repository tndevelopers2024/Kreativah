import type { StaticImageData } from "next/image";
import construction from "@/images/construction.jpg";
import education from "@/images/education.jpg";
import food from "@/images/food.jpg";
import healthcare from "@/images/healthcare.jpg";
import hotels from "@/images/hotels.jpg";
import manufacturing from "@/images/manufacturing.jpg";
import professional from "@/images/professional.jpg";
import retail from "@/images/retail.jpg";

export type Industry = {
  slug: string;
  name: string;
  need: string;
  start: string[];
  photo: StaticImageData;
  /** The part of the photo to keep when it is cut to a square or a circle. */
  focus: string;
};

export const industries: Industry[] = [
  { slug: "retail", name: "Retail and e-commerce", need: "Shoppers compare in seconds, so photos, price and trust have to land together.", start: ["website-app-development", "paid-advertising"], photo: retail, focus: "object-[54%_50%]" },
  { slug: "food", name: "Restaurants and food brands", need: "People decide with their eyes, then check Maps and reviews before they come.", start: ["video-photo-production", "seo-ai-search"], photo: food, focus: "object-[62%_50%]" },
  { slug: "healthcare", name: "Healthcare and wellness", need: "Patients want clear, careful information and an easy way to book.", start: ["website-app-development", "content-email-whatsapp"], photo: healthcare, focus: "object-[45%_40%]" },
  { slug: "education", name: "Education and training", need: "Admissions run on deadlines, and parents and students need different answers.", start: ["paid-advertising", "social-media-marketing"], photo: education, focus: "object-center" },
  { slug: "construction", name: "Real estate and construction", need: "Buyers take months to decide, so follow-up matters as much as the first enquiry.", start: ["video-photo-production", "content-email-whatsapp"], photo: construction, focus: "object-[66%_50%]" },
  { slug: "manufacturing", name: "Manufacturing and B2B", need: "Buyers search by specification and expect a profile they can forward to a manager.", start: ["graphic-design", "seo-ai-search"], photo: manufacturing, focus: "object-[60%_60%]" },
  { slug: "hotels", name: "Hotels and travel", need: "Guests want to picture the stay, then book without a detour.", start: ["video-photo-production", "website-app-development"], photo: hotels, focus: "object-center" },
  { slug: "professional-services", name: "Professional services", need: "Expertise is hard to see from outside, so it has to be explained well.", start: ["branding-strategy", "content-email-whatsapp"], photo: professional, focus: "object-[35%_30%]" },
];
