/** Shows a product on the home page's stage, optionally scrolling to it. */
export function pickProduct(id: string, scroll = false) {
  const input = document.getElementById(`pick-${id}`) as HTMLInputElement | null;
  if (!input) return;
  input.checked = true;
  if (scroll) {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("systems")?.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
  }
}
