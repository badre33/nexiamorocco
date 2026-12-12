import type { ComponentPropsWithoutRef } from "react";
import homeImages from "@/data/homeImages.json";

type ImageAsset = { src: string; width: number; height: number; srcSet: string | null; mobileSrcSet?: string };
type HomeImageProps = ComponentPropsWithoutRef<"img"> & { src: string; priority?: boolean };

export default function HomeImage({ src, priority, loading = "lazy", sizes = "100vw", ...props }: HomeImageProps) {
  const asset = (homeImages as Record<string, ImageAsset>)[src];
  const image = (
    <img
      {...props}
      src={asset?.src ?? src}
      srcSet={asset?.srcSet ?? undefined}
      sizes={asset?.srcSet ? sizes : undefined}
      width={asset?.width}
      height={asset?.height}
      loading={priority ? "eager" : loading}
      fetchPriority={priority ? "high" : undefined}
      decoding={priority ? "auto" : "async"}
    />
  );
  if (!priority || !asset?.mobileSrcSet) return image;

  return (
    <picture>
      <source media="(max-width: 639px)" srcSet={asset.mobileSrcSet} sizes={sizes} />
      {image}
    </picture>
  );
}
