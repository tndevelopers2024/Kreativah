export type Project = {
  client: string;
  title: string;
  summary: string;
  /** Slugs from lib/services.ts */
  services: string[];
  /** Image in /public, e.g. "/work/client-name.jpg" (4:3) */
  image: string;
  alt: string;
};

/** Add real projects here. The Our Work page switches to a project grid once there is one. */
export const projects: Project[] = [];
