import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { Cta, PageHead } from "@/components/parts";

export const metadata: Metadata = pageMeta({
  title: "About our EV charging hardware, software and hubs",
  description: "NXT CHARGE delivers EV charging hardware, software and infrastructure for businesses that sell charging or run their own stations.",
  path: "/about",
  image: "about",
  imageAlt: "An NXT CHARGE station"
});

const offer = [
  { href: "/products", img: "/images/cover.webp", w: 1160, h: 840, title: "Hardware", text: "AC and DC chargers from 3.3 kW to 480 kW, for two-, three- and four-wheelers." },
  { href: "/nxt-cloud", img: "/images/cloud.webp", w: 1124, h: 631, title: "Software", text: "A web and mobile platform where operators manage sites and drivers pay in a few clicks." },
  { href: "/nxt-hyphen", img: "/images/hyphen.webp", w: 956, h: 446, title: "Infrastructure", text: "Ready-to-deploy hubs with lounge facilities, for fuel stations, warehouses and public locations." },
];

export default function About() {
  return (
    <>
      <PageHead here="About" title={<>About <em className="script">us</em></>} lead="Complete EV charging for businesses that sell stations or run their own." image="/images/about.webp" />
      <section className="split wrap">
        <Image src="/images/guide.webp" alt="Woman in a black blazer beside an NXT CHARGE charger" width={1024} height={1536} className="portrait" />
        <div>
          <h2>One supplier for the <em className="script">whole</em> charging stop</h2>
          <p>NXT CHARGE delivers portable and AC chargers, high-power DC fast chargers, fully equipped charging hubs and the cloud platform that manages them. They’re built for electric two-wheelers, three-wheelers, four-wheelers and emerging e-mobility platforms.</p>
          <p>Every product is designed around three things: reliability, convenience for drivers and room to scale. That holds for a single charger outside a shop and for a network across many sites.</p>
          <p>Join us in powering the move to cleaner, more connected mobility.</p>
        </div>
      </section>
      <section className="section wrap tight">
        <h2>What we <em className="script">offer</em></h2>
        <div className="grid three">
          {offer.map((o) => (
            <Link key={o.title} href={o.href} className="card offer">
              <span className="card-img"><Image src={o.img} alt="" width={o.w} height={o.h} /></span>
              <span className="card-body"><b>{o.title}</b><span>{o.text}</span></span>
            </Link>
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}
