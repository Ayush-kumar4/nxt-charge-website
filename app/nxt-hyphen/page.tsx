import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { Cta, PageHead } from "@/components/parts";

export const metadata: Metadata = pageMeta({
  title: "NXT HYPHEN, ready-to-deploy EV charging hub",
  description: "A complete EV charging station with two configurable chargers, an air-conditioned lounge, vending machine and restrooms on about 6.1 by 3 metres.",
  path: "/nxt-hyphen",
  image: "nxt-hyphen",
  imageAlt: "NXT HYPHEN charging hub"
});

const groups: [string, [string, string][]][] = [
  ["Charging", [["DC fast charger", "Configurable up to 240 kW DC"], ["AC charger", "Configurable for any AC charger"], ["Energy management", "Load balancing and monitoring"]]],
  ["Comfort", [["Lounge", "Air-conditioned waiting area"], ["WiFi", "High-speed internet access"], ["Workstations", "Co-working desks"], ["Vending machine", "Snacks and beverages"], ["Coffee machine", "Self-service"], ["Restrooms", "Clean toilets, located behind"]]],
  ["Safety and hygiene", [["CCTV", "Surveillance system"], ["Fire system", "Fire suppression setup"], ["Lighting", "24x7 visibility"], ["Waste bins", "Recyclable waste bins"]]],
];

export default function Hyphen() {
  return (
    <>
      <PageHead here="Charging hubs" title={<span className="model">NXT HYPHEN</span>} lead="A complete EV charging hub: two chargers outside, a comfortable place to wait inside." />
      <section className="hubshot"><div className="wrap"><Image src="/images/hyphen.webp" alt="NXT HYPHEN hub front, with chargers on both sides, a lit lounge entrance and a vending machine" width={956} height={446} priority /></div></section>
      <section className="split wrap">
        <div>
          <h2>Easy to find, <em className="script">easy to stay</em></h2>
          <p>Each hub carries illuminated branding and its own station name, so drivers can spot it from the road. Two bays, one on each side of the entrance, take any AC or DC charger you choose.</p>
        </div>
        <figure>
          <Image src="/images/floor.webp" alt="Floor plan showing the lounge, washroom, entry gate, vending machine compartment and two charger bays" width={1105} height={510} />
          <figcaption>Indicative layout, about 6096 × 3048 mm</figcaption>
        </figure>
      </section>
      <section className="section wrap tight">
        <h2>What’s <em className="script">included</em></h2>
        <div className="specs">
          {groups.map(([t, rows]) => <div key={t}><h3>{t}</h3><dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>)}
        </div>
      </section>
      <Cta title={<>Have a <em className="script">location</em> in mind?</>} text="Tell us where it is and which vehicles stop there." />
    </>
  );
}
