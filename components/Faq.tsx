import Link from "next/link";

const L = ({ to, children }: { to: string; children: React.ReactNode }) => <Link href={to}>{children}</Link>;

/** Answers use only facts from the product catalogue. */
const faq: [string, React.ReactNode][] = [
  ["Which charger suits electric scooters and three-wheelers?", <>For fast charging, <L to="/products/nxt-slash-type-6-7">NXT SLASH</L> has two guns in any mix of Type 6 and Type 7, up to 24 kW. <L to="/products/nxt-x">NXT X</L> adds a Type 6 gun beside CCS2, so cars can share it. For something you can carry, choose the <L to="/products/nxt-dot-dc">NXT DOT DC</L>.</>],
  ["Which charger suits electric cars?", <>For a home, office or shop, <L to="/products/nxt-dash-type-2">NXT DASH</L> and the portable <L to="/products/nxt-dot-ac">NXT DOT</L> charge over Type 2 at up to 7.4 kW. For public fast charging, <L to="/products/nxt-slash-ccs2">NXT SLASH</L> offers two CCS2 guns at up to 160 kW, and <L to="/products/nxt-megawatt">NXT MEGAWATT</L> goes to four guns and 480 kW.</>],
  ["What is the difference between AC and DC charging?", <>An AC charger feeds the vehicle’s own onboard charger, which sets the pace. A DC charger does the conversion itself and feeds the battery directly, so it can work much faster.</>],
  ["What power supply does the site need?", <>The portable and wall-mounted units run on 230 Vac. The DC fast chargers and NXT X need a 415 Vac supply.</>],
  ["Can I manage the chargers from one place?", <>Yes. The fixed chargers connect over 4G or WiFi using OCPP 1.6, and <L to="/nxt-cloud">NXT Cloud</L> shows every site, session and payment on one dashboard.</>],
  ["How well are they protected against dust and water?", <>The portable NXT DOT units are rated IP67, NXT DASH is rated IP65, and the DC fast chargers and NXT X are rated IP55.</>],
];

export function Faq() {
  return (
    <section className="section wrap faq">
      <h2>Good <em className="script">to know</em></h2>
      <div>{faq.map(([q, a]) => <details key={q}><summary><h3>{q}</h3></summary><p>{a}</p></details>)}</div>
    </section>
  );
}
