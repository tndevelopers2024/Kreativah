const paths = {
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  pin: <><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  camera: <><rect x="3" y="7" width="18" height="13" rx="2.5" /><path d="m8 7 1.5-3h5L16 7" /><circle cx="12" cy="13.5" r="3.5" /></>,
  thumb: <path d="M7 11v9H3v-9h4Zm0 0 4-8c1.7 0 2.6 1.2 2.3 2.8L12.7 9H19a2 2 0 0 1 2 2.4l-1.4 7a2 2 0 0 1-2 1.6H7" />,
  play: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m10 9 5 3-5 3Z" /></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18" /></>,
  chat: <path d="M4 5h16v11H9l-5 4Z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" /></>,
  heart: <path d="M12 20S3.5 15 3.5 8.8A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8.5 2.4C20.5 15 12 20 12 20Z" />,
  send: <path d="M21 3 10 14M21 3l-7 18-4-7-7-4Z" />,
  megaphone: <path d="M3 10v4h4l9 5V5l-9 5Zm4 4 1.5 6h3L10 15.7M19 9a4 4 0 0 1 0 6" />,
  pen: <path d="m4 20 1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19Zm10.5-13.5 3 3" />,
  window: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M6.5 6.5h.01M9.5 6.5h.01" /></>,
  phone: <><rect x="6.5" y="2.5" width="11" height="19" rx="2.5" /><path d="M10.5 18.5h3" /></>,
  flag: <path d="M5 21V4h13l-2.5 4.5L18 13H5" />,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  tag: <><path d="M3.5 4.5a1 1 0 0 1 1-1h7l9 9-8 8-9-9Z" /><circle cx="8" cy="8" r="1.4" /></>,
  shapes: <><circle cx="7.5" cy="7.5" r="4" /><path d="m17 3.5 4 7h-8ZM4 14.5h7v6H4Z" /><path d="M17.5 14v7M14 17.5h7" /></>,
  book: <path d="M12 6.5C10 5 7 4.5 3 4.5v13.5c4 0 7 .5 9 2 2-1.5 5-2 9-2V4.5c-4 0-7 .5-9 2Zm0 0V20" />,
  refresh: <path d="M4 11a8 8 0 0 1 14.5-3.5L20 9.5M20 4.5v5h-5M20 13a8 8 0 0 1-14.5 3.5L4 14.5M4 19.5v-5h5" />,
  image: <><rect x="3" y="4" width="18" height="16" rx="2.5" /><circle cx="8.5" cy="9.5" r="1.7" /><path d="m3.5 17.5 5-4.5 3.5 3 4-4 4.5 4.5" /></>,
  page: <path d="M6 3h8l4.5 4.5V21H6ZM14 3v4.5h4.5M9 12.5h6M9 16.5h4" />,
  box: <path d="m12 3 8 4v10l-8 4-8-4V7ZM4 7l8 4 8-4M12 11v10" />,
  slides: <path d="M3 4h18M5 4v11h14V4M12 15v2.5M8.5 21l3.5-3.5 3.5 3.5M9 11.5V10M12 11.5v-4M15 11.5V9" />,
  board: <><rect x="3" y="6" width="18" height="9" rx="1.5" /><path d="M7.5 15v6M16.5 15v6M7.5 6V3.5M16.5 6V3.5" /></>,
  cursor: <path d="m5 4 5.5 15.5 2.7-6.3 6.3-2.7ZM13.5 13.5 19 19" />,
  cart: <><path d="M3 4h2.5l2.2 11h10.1l2.2-8H6.2" /><circle cx="9" cy="19" r="1.4" /><circle cx="16.5" cy="19" r="1.4" /></>,
  layers: <path d="m12 3 9 4.6-9 4.6-9-4.6ZM3 12.2l9 4.6 9-4.6M3 16.6l9 4.6 9-4.6" />,
  shield: <path d="M12 3 5 5.5v6c0 4.5 3 7.7 7 9.5 4-1.8 7-5 7-9.5v-6ZM9 11.8l2.2 2.2 4-4.2" />,
  gauge: <><path d="M4.5 18a9 9 0 1 1 15 0M12 13.5l3.5-4.5" /><circle cx="12" cy="13.5" r="1.2" /></>,
  shop: <path d="M4.5 11.5V20h15v-8.5M3 9.5 5 4h14l2 5.5a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0ZM10 20v-5h4v5" />,
  link: <path d="M10 14a4 4 0 0 0 5.7 0l3.1-3.1a4 4 0 0 0-5.7-5.7L12 6.3M14 10a4 4 0 0 0-5.7 0l-3.1 3.1a4 4 0 0 0 5.7 5.7l1.1-1.1" />,
  tick: <path d="m5 12.8 4.4 4.4L19 7.4" />,
  moon: <path d="M20 14.3A8.4 8.4 0 1 1 9.7 4 6.7 6.7 0 0 0 20 14.3Z" />,
  sun: <><circle cx="12" cy="12" r="4.2" /><path d="M12 2.7v2.1M12 19.2v2.1M2.7 12h2.1M19.2 12h2.1M5.4 5.4l1.5 1.5M17.1 17.1l1.5 1.5M5.4 18.6l1.5-1.5M17.1 6.9l1.5-1.5" /></>,
  spark: <path d="M11 4c.7 4.7 3 7 7.5 8-4.5 1-6.8 3.3-7.5 8-.7-4.7-3-7-7.5-8C8 11 10.3 8.7 11 4ZM19 3v4M17 5h4" />,
  calendar: <><rect x="3.5" y="5" width="17" height="15.5" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" /></>,
  grid: <path d="M4 4h6.5v6.5H4ZM13.5 4H20v6.5h-6.5ZM4 13.5h6.5V20H4ZM13.5 13.5H20V20h-6.5Z" />,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3.8 2.8-6 6.5-6s6.5 2.2 6.5 6M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.6c2.2.8 3.5 2.7 3.5 5.4" /></>,
  inbox: <path d="M6.5 5h11L21 13v6H3v-6ZM3 13h5l1.5 2.5h5L16 13h5" />,
  film: <><rect x="3" y="4.5" width="18" height="15" rx="2" /><path d="M7.5 4.5v15M16.5 4.5v15M3 9.5h4.5M3 14.5h4.5M16.5 9.5H21M16.5 14.5H21" /></>,
  drone: <><rect x="9" y="9.5" width="6" height="5" rx="1.5" /><path d="M9.3 10 6 7.5M14.7 10 18 7.5M9.3 14 6 16.5M14.7 14l3.3 2.5" /><circle cx="5" cy="6.5" r="2.3" /><circle cx="19" cy="6.5" r="2.3" /><circle cx="5" cy="17.5" r="2.3" /><circle cx="19" cy="17.5" r="2.3" /></>,
  scissors: <><circle cx="6" cy="6.5" r="2.7" /><circle cx="6" cy="17.5" r="2.7" /><path d="M8.3 8 20.5 17.5M8.3 16 20.5 6.5" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3.5 2" /></>,
};

export type IconName = keyof typeof paths;

export const serviceIcon: Record<string, IconName> = {
  "branding-strategy": "target",
  "graphic-design": "pen",
  "website-app-development": "window",
  "seo-ai-search": "search",
  "social-media-marketing": "heart",
  "paid-advertising": "megaphone",
  "video-photo-production": "camera",
  "content-email-whatsapp": "mail",
};

export function Icon({ name, className = "size-6" }: { name: IconName; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
      {paths[name]}
    </svg>
  );
}

/** The site's arrow: a thin shaft with a swept-back head. It takes the colour and size of the text around it. */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 19 16" fill="none" stroke="currentColor" strokeWidth="1.8" className={`h-[0.8em] w-[0.95em] shrink-0 ${className}`}>
      <path d="M0 8h18M10.5.3C11 4.3 14 7.4 19 8c-5 .6-8 3.7-8.5 7.7" />
    </svg>
  );
}

/** A telephone receiver, for calling. The `phone` icon above is a mobile phone. */
export function CallIcon({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={`fill-current ${className}`}>
      <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11 11 0 0 0 .6 3.6 1 1 0 0 1-.25 1z" />
    </svg>
  );
}
