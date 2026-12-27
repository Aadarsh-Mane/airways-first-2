import { ShipmentConsole } from "@/sections/quick-quote/ShipmentConsole";
import { RussiaFlag } from "@/components/ui/RussiaArt";
import { HeroCarousel, type BannerSlide } from "@/sections/hero/HeroCarousel";
import { AirSeaBanner, CourierBanner, PanIndiaBanner, RussiaBanner } from "@/sections/hero/banners";

const modes = ["International Courier", "Air Freight", "Sea Freight", "Road & Rail", "Import Shipments", "Warehousing"];

// Order set by the client on 28 Dec 2026.
const slides: BannerSlide[] = [
  { id: "courier", label: "Courier Service", content: <CourierBanner /> },
  { id: "pan-india", label: "PAN India Same Day", content: <PanIndiaBanner /> },
  { id: "air-sea", label: "Air & Sea Freight", content: <AirSeaBanner /> },
  { id: "mumbai-russia", label: "Mumbai to Russia", icon: <RussiaFlag className="h-[11px] self-center" />, content: <RussiaBanner /> },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative bg-white">
      <h1 id="hero-title" className="sr-only">
        AIRWAYS FIRST: International Courier, Air and Sea Freight and Same Day Delivery from India
      </h1>

      <HeroCarousel slides={slides} interval={7000} />

      <div className="relative z-20 bg-white pt-6 lg:pt-8">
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
