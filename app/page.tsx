import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChargeLane } from "@/components/ChargeLane";
import { Showroom } from "@/components/Showroom";
import { Cta, Slashes } from "@/components/parts";
import { Faq } from "@/components/Faq";
import { PowerPath } from "@/components/Art";
import { JsonLd, abs } from "@/lib/seo";
import { site } from "@/lib/site";
import { byPower } from "@/lib/products";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1>EV <em className="script">charging</em> from 3.3 to 480&nbsp;kW</h1>
            <p>Portable units, AC and DC fast chargers, and complete charging hubs. All built for businesses that sell charging or run their own.</p>
            <div className="btns">
              <Link href="/products" className="btn btn-lime">See the chargers</Link>
              <Link href="/contact" className="btn btn-line">Get a quote</Link>
            </div>
            <Slashes />
          </div>
          <div className="hero-photo">
            <div className="photo-frame">
              <Image src="/images/guide.webp" alt="Woman in a black blazer beside an NXT CHARGE charger" width={1024} height={1536} priority sizes="(max-width: 900px) 100vw, 520px" />
            </div>
          </div>
        </div>
      </section>

      <Showroom />
      <ChargeLane />

      <section className="section wrap">
        <div className="section-head">
          <h2>Eight chargers on <em className="script">one scale</em></h2>
          <p>Bar length shows maximum output. The range runs from a unit you can carry to one that feeds four vehicles.</p>
        </div>
        <ol className="ladder">
          {byPower.map((p) => (
            <li key={p.slug}>
              <Link href={`/products/${p.slug}`}>
                <span className="ladder-img"><Image src={p.image} alt="" width={p.size[0]} height={p.size[1]} /></span>
                <span className="ladder-name"><b className="model">{p.name}</b><small>{p.variant}</small></span>
                <span className="ladder-track"><i style={{ width: `${(p.kw / 480) * 100}%` }} /></span>
                <span className="ladder-kw">{p.kw} kW</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <PowerPath />

      <section className="split wrap">
        <Image src="/images/about.webp" alt="An NXT CHARGE station with cars and a scooter charging under a lit canopy" width={1240} height={882} />
        <div>
          <h2>Start with one charger, <em className="script">grow into</em> a network</h2>
          <p>We cover the whole job: the chargers, the software that runs them and the building around them. Start with a single unit at a home, office or shop. Add sites when you’re ready, with smart energy management across all of them.</p>
          <Link href="/about" className="link">About NXT CHARGE</Link>
        </div>
      </section>

      <section className="cloud">
        <Image className="cloud-bg" src="/images/cloud.webp" alt="" width={1124} height={631} />
        <div className="wrap cloud-in">
          <div>
            <h2><span className="model">NXT CLOUD</span></h2>
            <p>See every charger at every site from one web platform. Balance load, track energy use and take secure payments.</p>
            <Link href="/nxt-cloud" className="btn btn-lime">Explore NXT Cloud</Link>
          </div>
          <Image src="/images/software-laptop.webp" alt="NXT Cloud dashboard on a laptop" width={492} height={364} />
        </div>
      </section>

      <section className="section wrap hubteaser">
        <div className="section-head">
          <h2><span className="model">NXT HYPHEN</span></h2>
          <p>A complete charging stop: two chargers, an air-conditioned lounge, a vending machine and restrooms, on a footprint of about 6.1 by 3 metres.</p>
        </div>
        <Image src="/images/hyphen.webp" alt="NXT HYPHEN hub front with two chargers, a lounge door and a vending machine" width={956} height={446} />
        <Link href="/nxt-hyphen" className="link">See what’s inside</Link>
      </section>
      <Faq />
      <Cta />
      <JsonLd data={{ "@type": "WebSite", name: site.name, url: site.url, publisher: { "@id": abs("/#organization") } }} />
    </>
  );
}
