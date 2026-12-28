"use client";

export function BackToTop() {
  function scrollUp() {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
  }
  return (
    <button type="button" onClick={scrollUp} className="min-h-11 rounded-full border border-black/20 px-6 home:text-[0.78125rem] hover:bg-black hover:text-white">
      Back to top
    </button>
  );
}
