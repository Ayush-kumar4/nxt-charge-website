import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { Icon } from "@/components/Art";
import { Cta, PageHead } from "@/components/parts";

export const metadata: Metadata = pageMeta({
  title: "NXT Cloud, EV charging management software",
  description: "NXT Cloud is a web platform to monitor, balance and bill EV chargers across many sites, with an app for drivers. Works over OCPP 1.6.",
  path: "/nxt-cloud",
  image: "nxt-cloud",
  imageAlt: "NXT Cloud dashboard"
});

const caps = [
  ["Multi-site management", "Oversee every connected station, across buildings and locations, in one place."],
  ["Smart energy management", "Balance demand and supply to cut energy costs and prevent overloading."],
  ["Real-time monitoring", "Follow charging sessions and energy consumption as they happen."],
  ["Usage insights", "See detailed patterns in how your chargers are used."],
  ["Secure payments", "Drivers pay for each session in a few clicks."],
  ["OCPP 1.6", "Connected NXT chargers talk to the platform over OCPP 1.6."],
];

export default function Cloud() {
  return (
    <>
      <PageHead here="NXT Cloud" title={<span className="model">NXT CLOUD</span>} lead="The web platform for running large numbers of EV chargers, in one building or across many sites." image="/images/cloud.webp" />
      <section className="section wrap">
        <h2>What it <em className="script">does</em></h2>
        <dl className="features icons">{caps.map(([k, v]) => <div key={k}><dt><Icon name={k} />{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>
      <section className="split wrap devices">
        <div className="device-shot">
          <Image src="/images/software-laptop.webp" alt="Operator dashboard listing operators, stations, chargers and users" width={492} height={364} />
          <Image src="/images/software-phone.webp" alt="NXT CHARGE driver app sign-in screen" width={190} height={396} />
        </div>
        <div>
          <h2>One view for operators, <em className="script">one app</em> for drivers</h2>
          <p>Facility managers get a dashboard for stations, chargers and users. Drivers get a mobile app to track a session, see their energy use and pay.</p>
        </div>
      </section>
      <Cta title={<>Plan your <em className="script">charging network</em></>} text="Tell us how many sites and chargers you want to manage." />
    </>
  );
}
