export function imageSources(
  name: "players" | "cricket-hero" | "willow" | "boundary" | "highline",
  minimumWidth = 384,
) {
  return [256, 384, 640, 750, 828, 1080, 1200, 1920, 2048, 3840]
    .filter((width) => width >= minimumWidth)
    .map((width) => `/images/responsive/${name}-${width}.webp ${width}w`)
    .join(", ");
}
