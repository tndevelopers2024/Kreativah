import type { Metadata } from "next";
import { LegalSections } from "@/components/legal-sections";
import { HomeMotion } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What this website does with your information.",
};

// Keep this page true to the code. Update it before adding analytics, ad pixels, cookies or a form that sends to a server.
const contact = site.email ? `email us at ${site.email}` : site.phone ? `call us on ${site.phone}` : "ask us in the same conversation where you contacted us";

const channel = site.whatsapp ? "WhatsApp" : site.email ? "your email app" : null;

const sections = [
  {
    title: "The quote form",
    text: [
      "The form asks for your name, a phone number or email address, the services you are interested in and a few lines about your project. A business name is optional.",
      channel
        ? `This website does not send or store what you type. The form puts your request into a message in ${channel}, and it reaches us only if you press send there.`
        : "This website does not send or store what you type. The form only prepares the text on your own device so that you can copy it.",
    ],
  },
  {
    title: "When you contact us",
    text: [
      "If you send us your details, we use them to reply, to prepare a quote and to do the work you ask for. We do not sell them.",
      "Messages sent through WhatsApp or email are also handled by those services under their own privacy policies.",
    ],
  },
  {
    title: "Cookies and tracking",
    text: ["This website does not set cookies and does not use analytics or advertising trackers. If you switch between light and dark, your choice is kept in your own browser and is not sent to us."],
  },
  {
    title: "Hosting",
    text: ["Like any website, the company that hosts this one may record technical details of each visit, such as your IP address, browser type and the page requested, to keep the site running and secure."],
  },
  {
    title: "Your choices",
    text: [`You can ask what details we hold about you, and ask us to correct or delete them. To do that, ${contact}.`],
  },
  {
    title: "Changes",
    text: ["If how we handle information changes, we will update this page and the date on it."],
  },
];

export default function PrivacyPage() {
  return (
    <HomeMotion>
      {/* Without scripts nothing would bring the hidden parts in. */}
      <noscript><style>{"[data-motion]{opacity:1!important;transform:none!important}"}</style></noscript>

      <PageHero title="Your privacy" lead="What this website does with your information, in plain words. Last updated 29 December 2026." />

      <LegalSections sections={sections} />
    </HomeMotion>
  );
}
