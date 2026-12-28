import { Rise } from "./motion";

/**
 * The description under a section heading: one flowing paragraph.
 * Write 95 to 105 characters, so every section runs to two lines on a wide screen and three on a phone.
 */
export function Lead({ children, className = "" }: { children: string; className?: string }) {
  return (
    <Rise as="p" delay={0.08} className={`t-lead mt-4 max-w-[60ch] ${className}`}>
      {children}
    </Rise>
  );
}
