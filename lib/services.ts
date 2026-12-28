export type Tone = "red" | "black" | "mist" | "white";

export type Service = {
  slug: string;
  name: string;
  tone: Tone;
  wide: boolean;
  short: string;
  headline: string;
  intro: string;
  includes: { name: string; detail: string }[];
  steps: { name: string; detail: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: "branding-strategy",
    name: "Branding & Strategy",
    tone: "red",
    wide: true,
    short: "Strategy, naming, logos, guidelines and rebrands.",
    headline: "Decide what you stand for, then make it recognisable",
    intro:
      "A brand is the set of decisions that makes people pick you over the shop next door. We work out those decisions with you first. The name, logo and guidelines follow from them.",
    includes: [
      { name: "Brand strategy", detail: "Who you serve, what you promise them and how you differ from the alternatives, written down in plain language." },
      { name: "Naming and taglines", detail: "A shortlist of names and lines that are easy to say, spell and remember, with first-pass domain checks." },
      { name: "Logo design", detail: "A mark that holds up on a signboard, a phone screen and a rubber stamp, supplied in every format you need." },
      { name: "Brand guidelines", detail: "Rules for colour, type, tone and layout that your printer and your next hire can both follow." },
      { name: "Rebranding", detail: "An update to a brand you have outgrown, with a rollout plan so existing customers still recognise you." },
    ],
    steps: [
      { name: "Listen", detail: "We talk to you, your team and, where possible, a few of your customers." },
      { name: "Position", detail: "You get a short strategy document to agree on before any design begins." },
      { name: "Design", detail: "We present the identity on real items such as signs, packs and posts." },
      { name: "Hand over", detail: "You receive final files, guidelines and a walkthrough of how to use them." },
    ],
    faqs: [
      { q: "Can you design only a logo?", a: "Yes. We will still ask a few strategy questions first, because a logo needs something to express." },
      { q: "Will a rebrand confuse our existing customers?", a: "Not if it is planned. We decide what to keep, what to change and how to announce it before anything goes live." },
    ],
    related: ["graphic-design", "website-app-development"],
  },
  {
    slug: "graphic-design",
    name: "Graphic Design",
    tone: "mist",
    wide: false,
    short: "Social creatives, brochures, packaging, decks and hoardings.",
    headline: "Design for everything your customer sees or holds",
    intro:
      "Most people meet your business through a post, a pack or a hoarding long before they talk to you. We design those pieces so they look like they came from the same company.",
    includes: [
      { name: "Social media creatives", detail: "Post, story and carousel designs, plus templates your team can edit." },
      { name: "Brochures and flyers", detail: "Print pieces with a clear reading order and one obvious next step." },
      { name: "Packaging", detail: "Labels, boxes and pouches prepared to your printer's specifications." },
      { name: "Company profiles and pitch decks", detail: "Documents that explain your business to buyers, partners and investors." },
      { name: "Hoardings and event branding", detail: "Large-format design made to be read in a few seconds, from a distance." },
    ],
    steps: [
      { name: "Brief", detail: "We confirm the audience, the message, the size and the deadline." },
      { name: "First design", detail: "You see a proper layout with real text, not a rough idea." },
      { name: "Refine", detail: "We gather your comments and revise until the piece is right." },
      { name: "Deliver", detail: "You get print-ready or upload-ready files, named and organised." },
    ],
    faqs: [
      { q: "Do you handle printing?", a: "We prepare press-ready files and can talk directly to your printer about paper, finish and colour." },
      { q: "We already have brand guidelines. Will you follow them?", a: "Yes. Send them with your brief and we will work inside them." },
    ],
    related: ["branding-strategy", "social-media-marketing"],
  },
  {
    slug: "website-app-development",
    name: "Website & App Development",
    tone: "black",
    wide: false,
    short: "Business sites, landing pages, online stores and apps.",
    headline: "Websites and apps that make the next step easy",
    intro:
      "Visitors arrive with a question. A good website answers it quickly and makes it simple to call, book or buy. We design, build and look after sites and apps that do that.",
    includes: [
      { name: "Business websites", detail: "Fast, mobile-first sites that your team can update without calling a developer." },
      { name: "Landing pages", detail: "Single-purpose pages matched to one campaign, with enquiry tracking in place." },
      { name: "E-commerce", detail: "Shopify and WooCommerce stores, including product setup, payments and shipping." },
      { name: "UI/UX design", detail: "Screen flows and prototypes you can click through before anything is built." },
      { name: "Web and mobile apps", detail: "Customer portals, booking tools and internal systems for web, Android and iOS." },
      { name: "Maintenance", detail: "Updates, backups, security checks and small changes after launch." },
    ],
    steps: [
      { name: "Plan", detail: "We agree the pages, the features and what a visitor should do on each one." },
      { name: "Design", detail: "You review key screens on both phone and desktop." },
      { name: "Build", detail: "We develop on a private link so you can follow progress and test." },
      { name: "Launch", detail: "We check speed, forms and search basics, then go live and train your team." },
    ],
    faqs: [
      { q: "Shopify or WooCommerce?", a: "Shopify suits most stores that want less upkeep. WooCommerce suits those who need deeper control or already use WordPress. We will recommend one after seeing your catalogue." },
      { q: "Will we own the website?", a: "Yes. The domain, hosting and store accounts should be in your name, and we set them up that way." },
      { q: "Can you improve our current site instead?", a: "Often, yes. We review it first and tell you whether repairing or rebuilding is the better use of your budget." },
    ],
    related: ["seo-ai-search", "paid-advertising"],
  },
  {
    slug: "seo-ai-search",
    name: "SEO & AI Search",
    tone: "white",
    wide: false,
    short: "Google rankings, local search and visibility in AI answers.",
    headline: "Be the answer when people go looking",
    intro:
      "Customers now search on Google, on Maps and by asking AI assistants. We improve your site and your listings so you can be found, understood and cited in all three.",
    includes: [
      { name: "On-page SEO", detail: "Pages, titles and content shaped around what your customers actually search for." },
      { name: "Technical SEO", detail: "Fixes for speed, crawling, indexing and structured data." },
      { name: "Local SEO", detail: "Consistent listings and location pages for searches in your area." },
      { name: "Google Business Profile", detail: "Setup, categories, photos, posts and a steady approach to reviews." },
      { name: "Link building", detail: "Mentions from relevant, genuine sites. No bought link packages." },
      { name: "AEO and GEO", detail: "Clear, well-sourced content that AI assistants can quote when they answer questions in your field." },
    ],
    steps: [
      { name: "Audit", detail: "We find what is holding the site back and rank fixes by impact." },
      { name: "Fix", detail: "Technical problems and weak pages come first." },
      { name: "Build", detail: "We publish useful pages and earn links to them, month by month." },
      { name: "Report", detail: "You see rankings, traffic and enquiries in one readable report." },
    ],
    faqs: [
      { q: "How long does SEO take?", a: "Usually several months. Technical and local fixes can show results sooner, while competitive search terms take longer." },
      { q: "Can you guarantee the first position?", a: "No, and nobody can. Search engines decide rankings. We can commit to the work and show you what it changes." },
      { q: "What are AEO and GEO?", a: "Answer engine optimisation and generative engine optimisation. Both mean making your information easy for AI tools to find, trust and quote." },
    ],
    related: ["content-email-whatsapp", "website-app-development"],
  },
  {
    slug: "social-media-marketing",
    name: "Social Media Marketing",
    tone: "mist",
    wide: false,
    short: "Calendars, page management, reels, community and influencers.",
    headline: "Give people a reason to follow, and reply when they do",
    intro:
      "Posting every day is not a strategy. We plan what your pages should be known for, make the content and stay around for the conversation that follows.",
    includes: [
      { name: "Strategy and content calendars", detail: "Themes, formats and dates planned ahead, so you approve once instead of every morning." },
      { name: "Page management", detail: "Scheduling, publishing and keeping every profile current." },
      { name: "Reels", detail: "Short videos planned, shot and edited for how each platform is watched." },
      { name: "Community management", detail: "Replies to comments and messages in your voice, with sales enquiries passed on quickly." },
      { name: "Influencer marketing", detail: "Creators chosen for their audience, with clear briefs and disclosed partnerships." },
    ],
    steps: [
      { name: "Review", detail: "We look at your pages, your competitors and what your audience responds to." },
      { name: "Plan", detail: "You approve a monthly calendar with captions and visuals." },
      { name: "Publish", detail: "We post, reply and pass enquiries to your team." },
      { name: "Adjust", detail: "Each month's results shape the next month's plan." },
    ],
    faqs: [
      { q: "Which platforms should we be on?", a: "The ones your customers use and you can keep up. Two well-run pages beat five neglected ones." },
      { q: "Do we approve posts before they go out?", a: "Yes. You approve the calendar in advance, and anything unplanned is checked with you first." },
    ],
    related: ["video-photo-production", "graphic-design"],
  },
  {
    slug: "paid-advertising",
    name: "Paid Advertising",
    tone: "black",
    wide: true,
    short: "Google, Meta, YouTube and LinkedIn ads, remarketing and lead generation.",
    headline: "Spend on ads you can trace to a customer",
    intro:
      "Ads work when the audience, the message and the landing page agree with each other. We manage all three, and track enquiries so you can see what your budget brings in.",
    includes: [
      { name: "Google Ads", detail: "Search, Shopping and display campaigns for people already looking for what you sell." },
      { name: "Meta Ads", detail: "Facebook and Instagram campaigns built around strong creative and careful testing." },
      { name: "YouTube Ads", detail: "Video campaigns that make their point before the skip button appears." },
      { name: "LinkedIn Ads", detail: "Campaigns aimed by job role, company and industry for B2B sales." },
      { name: "Remarketing", detail: "Timely reminders for people who visited but did not enquire or buy." },
      { name: "Lead generation campaigns", detail: "Ad, form and follow-up set up together so leads reach your team quickly." },
    ],
    steps: [
      { name: "Set the target", detail: "We work out what a lead or sale can cost and still be worthwhile." },
      { name: "Set up tracking", detail: "Calls, forms and purchases are measured before money is spent." },
      { name: "Launch and test", detail: "We start with a few clear variations and let results choose." },
      { name: "Scale", detail: "Budget moves to what works. The rest is switched off." },
    ],
    faqs: [
      { q: "How much should we spend?", a: "It depends on your market and what a customer is worth to you. We will suggest a starting budget large enough to learn from, and explain how we got there." },
      { q: "Is the ad budget part of your fee?", a: "No. You pay the platforms directly from your own ad account, so you always see the real spend." },
    ],
    related: ["website-app-development", "video-photo-production"],
  },
  {
    slug: "video-photo-production",
    name: "Video & Photo Production",
    tone: "mist",
    wide: true,
    short: "Films, product shoots, reels, drone coverage, editing and animation.",
    headline: "Show it properly, and you will have less to explain",
    intro:
      "From a two-minute company film to a week of product photos, we handle the script, the shoot and the edit. Every shoot is planned so the footage works in more than one place.",
    includes: [
      { name: "Corporate films", detail: "Your people, place and process, told clearly for customers and recruits." },
      { name: "Ad films", detail: "Scripted spots for television, YouTube and social media." },
      { name: "Product shoots", detail: "Clean catalogue images and styled photographs for stores and campaigns." },
      { name: "Reels shoots", detail: "Several short videos captured in one planned session." },
      { name: "Drone and event coverage", detail: "Aerial and on-ground footage, with the required permissions arranged beforehand." },
      { name: "Video editing", detail: "Cutting, colour, sound and subtitles, including for footage you already have." },
      { name: "Motion graphics and 2D/3D animation", detail: "Explainers, product animations and logo stings for things a camera cannot show." },
    ],
    steps: [
      { name: "Script", detail: "We agree the message, the script and a shot list." },
      { name: "Prepare", detail: "Location, cast, props and permissions are arranged." },
      { name: "Shoot", detail: "We film to the plan, with room for good accidents." },
      { name: "Edit", detail: "You review a cut, then get final versions sized for each platform." },
    ],
    faqs: [
      { q: "Can you edit footage we shot ourselves?", a: "Yes. Send us samples first and we will tell you what can be done with them." },
      { q: "Do we get vertical and horizontal versions?", a: "Yes, when we know at the start. We frame shots differently if both are needed, so tell us where the video will run." },
    ],
    related: ["social-media-marketing", "paid-advertising"],
  },
  {
    slug: "content-email-whatsapp",
    name: "Content, Email & WhatsApp Marketing",
    tone: "red",
    wide: true,
    short: "Website copy, blogs, scripts, campaigns and automation.",
    headline: "Say something useful, to people who asked to hear it",
    intro:
      "Good writing wins the first enquiry. Good follow-up wins the second order. We write your content and set up the email and WhatsApp messages that keep customers coming back.",
    includes: [
      { name: "Website copy", detail: "Clear pages that explain what you do, for whom and what to do next." },
      { name: "Blogs", detail: "Articles that answer real customer questions and support your search visibility." },
      { name: "Ad copy and scripts", detail: "Headlines, captions and video scripts written for where they will appear." },
      { name: "Email campaigns", detail: "Newsletters, offers and announcements, designed, sent and measured." },
      { name: "WhatsApp campaigns", detail: "Approved message templates sent to customers who have opted in." },
      { name: "Marketing automation", detail: "Welcome messages, reminders and follow-ups that send themselves at the right time." },
    ],
    steps: [
      { name: "Learn", detail: "We collect the questions your customers ask and the words they use." },
      { name: "Write", detail: "You review drafts for accuracy. We handle the polish." },
      { name: "Set up", detail: "Lists, templates and automations are built and tested." },
      { name: "Improve", detail: "Opens, replies and sales tell us what to send next." },
    ],
    faqs: [
      { q: "Can we message anyone on WhatsApp?", a: "Only people who have agreed to hear from you. Messaging others risks complaints and a blocked number. We help you build a proper opt-in list." },
      { q: "Who checks that technical content is correct?", a: "You do, before it is published. We interview your experts and write from what they tell us." },
    ],
    related: ["seo-ai-search", "social-media-marketing"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
