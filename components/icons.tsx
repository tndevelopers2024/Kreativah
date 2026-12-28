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
