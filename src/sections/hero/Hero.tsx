import { ShipmentConsole } from "@/sections/quick-quote/ShipmentConsole";
import { HeroCarousel, type BannerSlide } from "@/sections/hero/HeroCarousel";
import { ImageBanner, imageBanners } from "@/sections/hero/banners";

const modes = ["International Courier", "Air Freight", "Sea Freight", "Road & Rail", "Import Shipments", "Warehousing"];

// Same-Day Delivery and Airport-to-Airport lead, as the client asked to highlight them.
const slides: BannerSlide[] = imageBanners.map((b, i) => ({
  id: b.id,
  label: b.label,
  tone: "light",
  content: <ImageBanner b={b} priority={i === 0} />,
}));

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative bg-white">
      <h1 id="hero-title" className="sr-only">
        AIRWAYS FIRST — International Courier, Air &amp; Sea Freight and Same-Day Delivery from India
      </h1>

      <HeroCarousel slides={slides} interval={6000} />

      <div className="relative z-20 bg-[linear-gradient(to_bottom,var(--color-mist)_50%,#fff_50%)] pt-8 lg:pt-10">
        <div className="wrap">
          <ShipmentConsole />
        </div>
      </div>

      {/* Capability strip */}
      <div className="bg-white pt-10 pb-2">
        <div className="wrap">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-3 border-b border-line pb-8 text-[0.9rem] font-medium text-ink-2 sm:grid-cols-3 lg:flex lg:items-center lg:justify-between">
            {modes.map((m) => (
              <li key={m} className="flex items-center gap-2.5">
                <span className="size-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                {m}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
