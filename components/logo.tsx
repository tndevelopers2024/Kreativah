import Image from "next/image";

/** The logo. Its letters are black on the light page and white on the dark one. */
export function Logo({ alt = "", eager = false, className }: { alt?: string; eager?: boolean; className: string }) {
  const shared = { width: 704, height: 450, loading: eager ? "eager" : "lazy" } as const;
  return (
    <>
      <Image src="/brand/logo.svg" alt={alt} {...shared} className={`${className} dark:hidden`} />
      <Image src="/brand/logo-light.svg" alt={alt} {...shared} className={`${className} hidden dark:block`} />
    </>
  );
}
