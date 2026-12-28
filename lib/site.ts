/**
 * Business details used across the whole site.
 * Fill in the empty strings before launch. Anything left empty is hidden, not faked.
 */
export const site = {
  name: "Kreativah",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Kreativah is a digital marketing agency. We design brands, build websites and run the campaigns that bring customers to them.",
  /** Where quote requests go, e.g. "hello@example.com" */
  email: "",
  /** Shown as written, e.g. "+91 00000 00000" */
  phone: "",
  /** Country code and number, digits only, e.g. "910000000000" */
  whatsapp: "",
  address: "",
  social: [] as { label: string; href: string }[],
};

/** Sections of the home page, plus two pages that are not built: those show the 404. */
export const nav = [
  { href: "/#services", label: "Services" },
  { href: "/#industries", label: "Industries" },
  { href: "/work", label: "Our work" },
  { href: "/#about", label: "About" },
  { href: "/blog", label: "Blog" },
];
