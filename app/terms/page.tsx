import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { LegalSections } from "@/components/legal-sections";
import { HomeMotion } from "@/components/motion";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Terms",
  description: "The terms for using this website.",
};

// These cover the website only. Work for a client is governed by the written plan they approve.
const sections = [
  {
    title: "Using this website",
    text: ["This website describes what Kreativah does. You are welcome to read it and share links to it. Please do not misuse it, try to break it or present it as your own."],
  },
  {
    title: "Quotes and projects",
    text: ["Sending a request does not create a contract or commit you to anything. Work starts only when you approve a written plan with its scope, timeline and price. That plan sets the terms of the project."],
  },
  {
    title: "Information and advice",
    text: ["The pages and blog posts give general information. They may not suit your business, and we do not promise any particular ranking, number of enquiries or sales from following them."],
  },
  {
    title: "Ownership",
    text: ["The Kreativah name, logo and writing on this website belong to Kreativah. Some photographs are used under licences from their providers. Please ask before reusing anything."],
  },
  {
    title: "Other services",
    text: ["Names such as Google, Instagram, Facebook, YouTube, LinkedIn and WhatsApp belong to their owners. Naming them does not mean they endorse Kreativah."],
  },
  {
    title: "Your details",
    text: [<Fragment key="privacy">For how we handle your details, see the <Link href="/privacy" className="link text-red">privacy page</Link>.</Fragment>],
  },
  {
    title: "Changes",
    text: ["We may update the website and these terms. The date on this page shows the latest version."],
  },
];

export default function TermsPage() {
  return (
    <HomeMotion>
      {/* Without scripts nothing would bring the hidden parts in. */}
      <noscript><style>{"[data-motion]{opacity:1!important;transform:none!important}"}</style></noscript>

      <PageHero title="Website terms" lead="The terms for using this website, in plain words. Last updated 29 December 2026." />

      <LegalSections sections={sections} />
    </HomeMotion>
  );
}
