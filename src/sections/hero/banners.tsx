import Link from "next/link";
import { getImageProps } from "next/image";

/*
 * Hero banner artwork lives in /public/images/banners as finished images —
 * an 8:3 desktop cut and a 9:16 full-screen mobile cut of every banner (`-mobile-tall`).
 * The headline is repeated as hidden text so search engines and screen readers get it.
 */
export type ImageBannerData = {
  id: string;
  label: string;
  href: string;
  title: string;
  alt: string;
  file: string;
};

export const imageBanners: ImageBannerData[] = [
  {
    id: "same-day",
    label: "Same-Day Delivery",
    href: "/services/same-day-delivery",
    title: "Same-Day Delivery — booked this morning, delivered today",
    alt: "AIRWAYS FIRST same-day delivery: urgent documents and parcels delivered within the same day, pan-India",
    file: "same-day",
  },
  {
    id: "airport-to-airport",
    label: "Airport-to-Airport",
    href: "/services/airport-to-airport",
    title: "Airport-to-Airport cargo — air cargo between origin and destination airports",
    alt: "AIRWAYS FIRST cargo aircraft taking off: airport-to-airport air cargo from Mumbai",
    file: "airport-to-airport",
  },
  {
    id: "international-courier",
    label: "International Courier",
    href: "/services/international-courier",
    title: "International Courier — any country, door to door",
    alt: "AIRWAYS FIRST courier with a parcel: door-to-door international courier from India to destinations worldwide",
    file: "international-courier",
  },
  {
    id: "air-sea-freight",
    label: "Air & Sea Freight",
    href: "/services/sea-freight",
    title: "Air & Sea Freight — urgent cargo by air, heavy cargo by sea",
    alt: "AIRWAYS FIRST aircraft over a container vessel at port: air and sea freight forwarding for export and import cargo",
    file: "air-sea-freight",
  },
];

export function ImageBanner({ b, priority = false }: { b: ImageBannerData; priority?: boolean }) {
  const common = { alt: b.alt, sizes: "100vw", quality: 82 };
  const {
    props: { srcSet: mobileSet },
  } = getImageProps({ ...common, src: `/images/banners/${b.file}-mobile-tall.webp`, width: 1080, height: 1920 });
  const {
    props: { srcSet: desktopSet, ...img },
  } = getImageProps({
    ...common,
    src: `/images/banners/${b.file}-desktop.webp`,
    width: 2400,
    height: 900,
    priority,
  });

  return (
    <Link href={b.href} className="block bg-mist" draggable={false}>
      <span className="sr-only">{b.title}</span>
      <picture>
        <source media="(max-width: 767px)" srcSet={mobileSet} width={1080} height={1920} />
        <source media="(min-width: 768px)" srcSet={desktopSet} width={2400} height={900} />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
        <img {...img} className="block h-auto w-full select-none" draggable={false} />
      </picture>
    </Link>
  );
}
