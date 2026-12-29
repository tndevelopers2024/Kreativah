import type { StaticImageData } from "next/image";

/** The photo is optional: the client's own shop, product or work. Without one the card shows only the words. */
export type Review = { quote: string; name: string; business: string; photo?: StaticImageData };

/**
 * Real words from real clients only, used with their permission.
 * While this list is empty, visitors do not see the section at all.
 */
export const reviews: Review[] = [];
