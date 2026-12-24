/** Line drawings for the dark theme. Lines are quiet violet; "live" lines carry a slow pulse of lime. */

const car = "M20 92c-6 0-10-3-10-9 0-14 4-19 16-22l24-6 24-23c6-5 12-7 21-7h42c10 0 17 3 24 9l24 21 27 5c12 3 17 9 17 20 0 8-3 12-10 12h-12M170 92H78M44 92H20";

/** A car plugged into a charger, for the page headers. */
export function ChargeArt() {
  return (
    <svg className="art charge-art" viewBox="0 0 560 250" aria-hidden="true">
      <path className="faint" d="M0 224h560M40 238h60M150 238h60M260 238h60M370 238h60M480 238h60" />
      <g transform="translate(24 118)">
        <path d={car} />
        <path className="faint" d="M58 55l20-18c4-4 9-5 15-5h12v23zM114 32h22c8 0 13 2 18 6l18 17h-58zM110 55v36M122 66h12" />
        <circle cx="61" cy="92" r="17" /><circle className="faint" cx="61" cy="92" r="7" />
        <circle cx="187" cy="92" r="17" /><circle className="faint" cx="187" cy="92" r="7" />
      </g>
      <g transform="translate(396 26)">
        <path d="M14 0h76c8 0 14 6 14 14v170H0V14C0 6 6 0 14 0zM12 184h80v14H12z" />
        <rect className="faint" x="18" y="22" width="68" height="72" rx="6" />
        <path className="lit" d="M56 34L42 60h12l-4 22 16-28H54z" />
        <path className="faint" d="M14 160l10-16M26 160l10-16M38 160l10-16M66 160l10-16M78 160l10-16" />
      </g>
      <path id="lead" d="M396 118c-46 0-34 92-84 92-44 0-30-42-58-42" />
      <path className="live" pathLength={100} d="M396 118c-46 0-34 92-84 92-44 0-30-42-58-42" />
    </svg>
  );
}

const steps: [string, string, React.ReactNode][] = [
  ["Power comes in", "230 Vac for portable and AC units, 415 Vac for DC fast chargers.", (
    <><path d="M80 12L52 128M80 12l28 116M66 70h28M59 98h42M72 44h16M66 70l35 28M94 70L59 98M72 44l22 26M88 44L66 70" /><path d="M36 44h88M44 70h72M36 44v8M124 44v8M44 70v8M116 70v8" /><path className="faint" d="M0 58c14 0 26-2 36-6M160 58c-14 0-26-2-36-6M20 128h120" /></>
  )],
  ["The charger delivers it", "From 3.3 kW on a portable unit to 480 kW across four guns.", (
    <><rect x="50" y="12" width="60" height="108" rx="9" /><path d="M56 120h48v8H56z" /><rect className="faint" x="60" y="24" width="40" height="38" rx="4" /><path className="lit" d="M82 29l-9 15h8l-3 13 10-17h-8z" /><path d="M110 52c22 0 10 58 26 58 10 0 10-10 10-26M50 52c-22 0-10 58-26 58-10 0-10-10-10-26" /><path d="M140 72h12v12h-12zM8 72h12v12H8z" /><path className="faint" d="M60 108l7-12M69 108l7-12M78 108l7-12M20 128h120" /></>
  )],
  ["NXT Cloud keeps watch", "Fixed chargers send live data over 4G or WiFi, using OCPP 1.6.", (
    <><path d="M50 74c-14 0-24-9-24-21s9-20 21-21c4-13 15-20 29-20 16 0 28 10 31 24 15 0 26 7 26 19 0 11-9 19-22 19z" /><path className="lit" d="M58 60V48M70 60V38M82 60V44M94 60V32" /><path className="faint" d="M80 74v22M80 96H40v14M80 96h40v14M80 96v14" /><rect x="30" y="110" width="20" height="18" rx="3" /><rect x="70" y="110" width="20" height="18" rx="3" /><rect x="110" y="110" width="20" height="18" rx="3" /></>
  )],
  ["Drivers get moving", "They follow the session in the app, pay in a few clicks and go.", (
    <><g transform="translate(-4 34) scale(.72)"><path d={car} /><path className="faint" d="M58 55l20-18c4-4 9-5 15-5h12v23zM114 32h22c8 0 13 2 18 6l18 17h-58z" /><circle cx="61" cy="92" r="17" /><circle cx="187" cy="92" r="17" /></g><path className="lit" d="M0 62h-16M0 74h-26M0 86h-14" transform="translate(6 0)" /><path className="faint" d="M0 128h160" /></>
  )],
];

/** How power travels from the grid to the road. Runs across on wide screens and down on phones. */
export function PowerPath() {
  return (
    <section className="path">
      <div className="wrap">
        <h2>From the grid <em className="script">to the road</em></h2>
        <ol>
          {steps.map(([title, text, art]) => (
            <li key={title}>
              <svg className="art" viewBox="-20 0 200 140" aria-hidden="true">{art}</svg>
              <span className="wire" aria-hidden="true"><i /></span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** A roadside charging stop drawn along the top of the footer. */
export function Roadside() {
  return (
    <svg className="art roadside" viewBox="0 0 1440 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path className="faint" d="M0 134h96V70h54v64h22V44h62v90h40V84h48v50h130M1010 134V64h56v70h26V36h50v98h32V78h66v56h50V56h44v78h106M112 84h8M130 84h8M112 100h8M130 100h8M186 60h10M208 60h10M186 78h10M208 78h10M186 96h10M208 96h10M1024 80h8M1044 80h8M1024 96h8M1044 96h8M1106 52h8M1124 52h8M1106 70h8M1124 70h8M1106 88h8M1124 88h8" />
      <path d="M452 134h540M520 134V62M924 134V62M484 62h476l-14-20H498zM640 134V76h164v58M664 134V88h50v46M730 90h58v26h-58z" />
      <path className="lit" d="M484 66h476" />
      <path d="M560 134v-46c0-4 3-7 7-7h18c4 0 7 3 7 7v46M850 134v-46c0-4 3-7 7-7h18c4 0 7 3 7 7v46M568 90h16v14h-16zM858 90h16v14h-16z" />
      <path className="faint" d="M392 134v-24M392 112c-12 0-16-8-14-17 2-10 9-15 14-15s12 5 14 15c2 9-2 17-14 17zM422 134v-16M422 119c-8 0-11-6-9-12 1-7 6-11 9-11s8 4 9 11c2 6-1 12-9 12z" />
      <path d="M0 134h1440" /><path className="live" pathLength={100} d="M0 134h1440" />
    </svg>
  );
}

const icons: Record<string, React.ReactNode> = {
  "Multi-site management": <><path d="M24 42s13-12 13-22a13 13 0 10-26 0c0 10 13 22 13 22z" /><path className="lit" d="M26 11l-6 10h6l-2 8 6-10h-6z" /></>,
  "Smart energy management": <><path d="M24 8v32M12 40h24M8 16h32" /><path className="lit" d="M8 16l-5 12h10zM40 16l-5 12h10z" /></>,
  "Real-time monitoring": <><rect x="4" y="8" width="40" height="28" rx="4" /><path className="lit" d="M10 23h7l4-8 6 15 4-7h7" /><path d="M16 42h16" /></>,
  "Usage insights": <><path d="M6 6v36h36" /><path className="lit" d="M14 34V24M23 34V14M32 34V20M40 34V10" /></>,
  "Secure payments": <><rect x="4" y="11" width="40" height="27" rx="4" /><path d="M4 20h40" /><path className="lit" d="M11 30h10M30 30h6" /></>,
  "OCPP 1.6": <><circle cx="10" cy="24" r="6" /><circle cx="38" cy="10" r="6" /><circle cx="38" cy="38" r="6" /><path className="lit" d="M15 21l17-9M15 27l17 9" /></>,
};
export const Icon = ({ name }: { name: string }) => <svg className="art icon" viewBox="0 0 48 48" aria-hidden="true">{icons[name]}</svg>;
