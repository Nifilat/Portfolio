import images from "./images.json";

export type ImageName = keyof typeof images;

/** Lets the browser pick the smallest version that still looks sharp at `sizes`. */
export default function Picture({ name, alt, sizes, priority = false }: { name: ImageName; alt: string; sizes: string; priority?: boolean }) {
  const { src, avif, width, height } = images[name];
  return (
    <picture>
      <source type="image/avif" srcSet={avif} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} width={width} height={height} alt={alt} loading={priority ? undefined : "lazy"} fetchPriority={priority ? "high" : undefined} />
    </picture>
  );
}
