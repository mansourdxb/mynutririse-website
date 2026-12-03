import Image from "next/image";

/**
 * Neutral phone frame drawn in CSS (no device photo), so any real screenshot
 * fits it: the frame follows the screenshot's own aspect ratio.
 *
 * The homepage screens are 1.2.8 iPhone captures (1290×2796); three Android
 * captures were cropped to the same shape. For screens of another shape, pass
 * their width/height — nothing else changes.
 */
export function DeviceFrame({
  src,
  alt,
  width = 1290,
  height = 2796,
  sizes,
  eager = false,
  className = "",
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  /** The rendered width of the frame, for responsive image selection. */
  sizes: string;
  /** Above the fold: load first instead of lazily. */
  eager?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[2.4rem] bg-[#14181a] p-[3.2%] shadow-[0_30px_60px_-30px_rgb(14_26_21/0.45),0_0_0_1px_rgb(255_255_255/0.06)_inset] dark:shadow-[0_30px_60px_-24px_rgb(0_0_0/0.8),0_0_0_1px_rgb(255_255_255/0.08)_inset] ${className}`}
    >
      <div className="overflow-hidden rounded-[2rem] bg-black" style={{ aspectRatio: `${width} / ${height}` }}>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          className="block h-full w-full object-cover"
        />
      </div>
    </div>
  );
}
