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

/** Add real projects here. The home page shows the first five and the Our work page (app/work) shows them all. */
export const projects: Project[] = [];
