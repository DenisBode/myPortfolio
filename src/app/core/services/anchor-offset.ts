/**
 * Offset for anchor links: the scroll margin of the section the link points to.
 * The router scrolls with window.scrollTo and ignores scroll-margin-top by itself,
 * so this lets the CSS of each section decide where it lands below the fixed header.
 * @returns The horizontal and vertical offset in pixels.
 */
export function anchorOffset(): [number, number] {
  const target = document.getElementById(window.location.hash.slice(1));
  const margin = target ? parseFloat(getComputedStyle(target).scrollMarginTop) : 0;
  return [0, Number.isNaN(margin) ? 0 : margin];
}
