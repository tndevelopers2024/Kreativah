import Image from "next/image";
import chart from "@/images/about.jpg";
import desk from "@/images/analytics.jpg";
import team from "@/images/banner.jpg";
import phone from "@/images/get-found.jpg";
import studio from "@/images/look-the-part.jpg";
import shoot from "@/images/photoshoot.jpg";
import planning from "@/images/planning.jpg";
import ads from "@/images/post-ads.jpg";
import design from "@/images/post-brief.jpg";
import { getService } from "@/lib/services";
import { Icon } from "./icons";
import { JourneySteps } from "./journey-steps";

const Avatar = () => <span className="grid size-9 shrink-0 place-items-center rounded-full bg-red text-xs font-semibold text-white">K</span>;

function SearchScreen() {
  return (
    <div className="step-in p-3 text-[0.84375rem] leading-normal">
      <p className="flex items-center gap-2 rounded-full border-2 border-black/15 px-3 py-2">
        <Icon name="search" className="size-4" /> marketing agency near me
      </p>
      <p className="mt-4 text-[0.6875rem] text-[#686b67]">Sponsored</p>
      <p className="text-[0.84375rem] font-semibold tracking-[-0.01em]">Kreativah</p>
      <p className="text-[0.71875rem] text-[#686b67]">Brands, websites and campaigns</p>
      <Image src={team} alt="" sizes="260px" className="mt-2 aspect-[2/1] w-full rounded-lg object-cover" />
      <div className="mt-4 border-t border-black/15 pt-3">
        <p className="text-[0.84375rem] font-semibold tracking-[-0.01em]">Kreativah</p>
        <p className="text-[0.71875rem] text-[#686b67]">Digital marketing agency</p>
        <p className="mt-2 flex gap-2">
          <span className="rounded-full bg-black px-4 py-1.5 text-[0.78125rem] font-semibold text-white">Message</span>
          <span className="rounded-full bg-mist px-4 py-1.5 text-[0.78125rem] font-semibold">Website</span>
        </p>
      </div>
      <p className="mt-4 flex items-center gap-2 border-t border-black/15 pt-3 text-[0.71875rem] text-[#686b67]">
        <Icon name="chat" className="size-4" /> Ask for a plan and a quote
      </p>
    </div>
  );
}

const tiles = [shoot, chart, design, studio, phone, desk, team, ads, planning];

function ProfileScreen() {
  return (
    <div className="step-in text-[0.84375rem] leading-normal">
      <div className="flex items-center gap-2 p-3">
        <Avatar />
        <div>
          <p className="text-[0.84375rem] font-semibold tracking-[-0.01em]">kreativah</p>
          <p className="text-[0.71875rem] text-[#686b67]">Digital marketing agency</p>
        </div>
        <span className="ml-auto rounded-full bg-black px-3 py-1.5 text-[0.78125rem] font-semibold text-white">Follow</span>
      </div>
      <p className="px-3 pb-3 text-xs">Brands, websites and campaigns. Message us for a quote.</p>
      <div className="grid grid-cols-3 gap-0.5">
        {tiles.map((src) => (
          <Image key={src.src} src={src} alt="" sizes="90px" className="aspect-square w-full object-cover" />
        ))}
      </div>
      <p className="flex justify-around py-3">
        <Icon name="heart" className="size-5" />
        <Icon name="chat" className="size-5" />
        <Icon name="send" className="size-5" />
      </p>
    </div>
  );
}

function WebsiteScreen() {
  return (
    <div className="step-in text-[0.84375rem] leading-normal">
      <p className="flex items-center gap-2 border-b border-black/15 px-3 py-2 text-[0.71875rem] text-[#686b67]">
        <Icon name="window" className="size-4" /> Kreativah
      </p>
      <Image src={desk} alt="" sizes="260px" className="aspect-[3/2] w-full object-cover" />
      <div className="p-3">
        <p className="t-card">Get found online</p>
        <p className="mt-1 text-[0.71875rem] text-[#686b67]">Brand, web and campaigns in one place.</p>
        <p className="mt-3 rounded-full bg-red py-2 text-center text-[0.78125rem] font-semibold text-white">Get a quote</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[{ src: phone, name: "Social media" }, { src: shoot, name: "Photo shoots" }].map((p) => (
            <div key={p.name}>
              <Image src={p.src} alt="" sizes="120px" className="aspect-[4/3] w-full rounded-lg object-cover" />
              <p className="mt-1 text-[0.78125rem] font-medium">{p.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ChatScreen() {
  const them = "max-w-[85%] self-start rounded-2xl rounded-bl-none bg-white px-3 py-2";
  const us = "max-w-[85%] self-end rounded-2xl rounded-br-none bg-red px-3 py-2 text-white";
  return (
    <div className="flex h-full flex-col bg-mist text-[0.84375rem] leading-[1.6]">
      <p className="flex items-center gap-2 bg-black p-3 font-semibold text-white"><Avatar /> Kreativah</p>
      <div className="step-in flex flex-col gap-2 p-3">
        <p className={them}>Hi, can people find my shop on Google?</p>
        <p className={us}>Yes. We set up Maps and search ads.</p>
        <Image src={chart} alt="" sizes="170px" className="aspect-[4/3] w-3/4 self-end rounded-xl object-cover" />
        <p className={them}>What would it cost?</p>
        <p className={us}>Tell us what you sell. We will send a quote.</p>
      </div>
    </div>
  );
}

const steps = [
  { title: "They search", text: "Your business and your ad show up when someone is looking.", services: ["seo-ai-search", "paid-advertising"], Screen: SearchScreen },
  { title: "They check you out", text: "Your page shows your work and how to reach you.", services: ["social-media-marketing"], Screen: ProfileScreen },
  { title: "They visit your site", text: "What you do, proof of it and one clear button to act.", services: ["website-app-development"], Screen: WebsiteScreen },
  { title: "They message you", text: "Quick replies, offers and reminders bring them back.", services: ["content-email-whatsapp"], Screen: ChatScreen },
];

/** An example, our own agency, followed through the four places a customer meets it. */
export function Journey() {
  return (
    <section className="bg-mist" aria-labelledby="journey">
      <JourneySteps
        lines={[["How", "customers"], ["find", "you"]]}
        last="now"
        intro="Four quick steps, all on a phone. Here they are for a marketing agency: us."
        photo={desk}
        steps={steps.map(({ title, text, services, Screen }) => ({
          title,
          text,
          services: services.map((s) => getService(s)?.name).join(" + "),
          screen: <Screen />,
        }))}
      />
    </section>
  );
}
