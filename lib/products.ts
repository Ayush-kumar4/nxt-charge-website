/** Every figure here is taken from the NXT CHARGE product catalogue. */
export type Row = [label: string, value: string];
export type Product = {
  slug: string;
  name: string;
  variant: string;
  type: "AC" | "DC" | "Universal";
  category: string;
  kw: number;
  connector: string;
  ip: string;
  input: string;
  summary: string;
  image: string;
  size: [number, number];
  highlights: Row[];
  features: Row[];
  specs: { title: string; rows: Row[] }[];
};

const inputSpecs = (voltage: string, current: string) => ({
  title: "Input",
  rows: [["Voltage", voltage], ["Frequency", "50 Hz ±5%"], ["Current", current], ["Power factor", "> 0.99"]] as Row[],
});

const portableSpecs = [
  {
    title: "Mechanical",
    rows: [
      ["Ambient temperature", "0°C to 50°C"], ["Indication", "Multi-colour LED"], ["Altitude", "< 2000 m"],
      ["Humidity", "< 95%, non-condensing"], ["Ingress protection", "IP67"],
    ] as Row[],
  },
  {
    title: "Protection",
    rows: [["Electrical", "Over voltage, over current, short circuit, surge, ground fault, residual current detection"]] as Row[],
  },
];

const fixedSpecs = (ip: string, display: string, vehicle?: string, language = true) => [
  {
    title: "Environment",
    rows: [
      ["Ambient temperature", "0°C to 50°C"], ["Storage temperature", "0°C to 70°C"], ["Altitude", "< 2000 m"],
      ["Humidity", "< 95%, non-condensing"], ["Ingress protection", ip],
    ] as Row[],
  },
  {
    title: "Interface and communication",
    rows: [
      ["Display / indication", display],
      ...(language ? [["Language", "English"]] : []),
      ["Push button", "Emergency stop"], ["User authentication", "RFID, OTP, mobile app"], ["Internet", "4G, WiFi"],
      ["Charger to CMS", "OCPP 1.6"], ...(vehicle ? [["Charger to vehicle", vehicle]] : []),
    ] as Row[],
  },
  {
    title: "Protection",
    rows: [["Electrical", "Over voltage, under voltage, over current, short circuit, surge, over temperature, ground fault, residual current detection"]] as Row[],
  },
];

const rugged: Row = ["User-centric design", "Functional, rugged and strong"];
const wireless: Row = ["Wireless communication", "Real-time data to the cloud over 4G or WiFi"];
const touch: Row = ["Touch-enabled display", "Easy access to charging data and operations"];
const rfid: Row = ["Smart card RFID and QR", "Open and closed access for EV drivers"];
const estop: Row = ["Emergency button", "Immediate shutdown when it is needed"];
const install: Row = ["Easy installation", "Hassle-free installation and connectivity"];
const standalone: Row = ["Standalone design", "A freestanding unit for better accessibility"];
const app: Row = ["WiFi, Bluetooth and 4G", "Connects to the mobile app for quick commands"];
const minimal: Row = ["Durable, user-centric design", "Minimal, with the end user in mind"];
const simple: Row = ["Easy to install and operate", "Simple and effective functional design"];

export const products: Product[] = [
  {
    slug: "nxt-dot-ac", name: "NXT DOT", variant: "AC Portable Charger", type: "AC", category: "Portable",
    kw: 7.4, connector: "Type 2", ip: "IP67", input: "230 Vac", image: "/images/dot-ac.webp", size: [343,718],
    summary: "A portable Type 2 charger in a rugged IP67 casing, with a 3-pin input and a grab handle.",
    highlights: [["Output power", "Up to 7.4 kW"], ["Connector", "Type 2"], ["Input supply", "230 Vac"], ["Ingress protection", "IP67"]],
    features: [
      ["LED indicator", "Multi-colour LEDs for status monitoring"], ["Grab handle", "For easy portability"],
      ["IP67 outer casing", "Rugged and durable"], ["User-centric design", "Different attachments for different applications"],
      ["AC 3-pin input connector", "For electrical shock protection and safety"],
      ["AC Type 2 output connector", "Universally adopted for EV AC charging"],
    ],
    specs: [
      inputSpecs("230 Vac ±10%", "< 32 A"),
      { title: "Output", rows: [["Power", "Up to 7.4 kW"], ["Voltage", "230 Vac ±10%"], ["Current", "< 32 A"], ["Connector", "Type 2"]] },
      ...portableSpecs,
    ],
  },
  {
    slug: "nxt-dot-dc", name: "NXT DOT", variant: "DC Portable Charger", type: "DC", category: "Portable",
    kw: 3.3, connector: "Configurable", ip: "IP67", input: "230 Vac", image: "/images/dot-dc.webp", size: [567,406],
    summary: "Portable DC charging up to 80 Vdc, with an output connector configured for your vehicle.",
    highlights: [["Output power", "Up to 3.3 kW"], ["Output voltage", "Up to 80 Vdc"], ["Efficiency", "> 93%"], ["Ingress protection", "IP67"]],
    features: [
      ["Configurable output connector", "Customised for different vehicle requirements"], ["Grab handle", "For easy portability"],
      ["Input connector with PRCD", "For electrical shock protection and safety"],
      ["User-centric design", "Different attachments for different applications"], ["IP67 outer casing", "Rugged and durable"],
    ],
    specs: [
      inputSpecs("230 Vac ±10%", "< 16 A"),
      { title: "Output", rows: [["Power", "Up to 3.3 kW"], ["Voltage", "Up to 80 Vdc"], ["Current", "< 50 A"], ["Connector", "Configurable"], ["Efficiency", "> 93%"]] },
      ...portableSpecs,
    ],
  },
  {
    slug: "nxt-dash-type-2", name: "NXT DASH", variant: "AC Charger, Type 2", type: "AC", category: "Fixed AC",
    kw: 7.4, connector: "Type 2", ip: "IP65", input: "230 Vac", image: "/images/dash-type2.webp", size: [339,649],
    summary: "A connected AC charger with an LCD, an integrated connector holder and app control.",
    highlights: [["Output power", "Up to 7.4 kW"], ["Connector", "Type 2"], ["Protocol", "OCPP 1.6"], ["Ingress protection", "IP65"]],
    features: [
      minimal, simple, ["Connector holder", "Integrated into the design of the charger"],
      ["LCD character display", "For status monitoring"], app, ["AC Type 2 output connector", "Universally adopted for EV AC charging"],
    ],
    specs: [
      inputSpecs("230 Vac ±10%", "< 32 A"),
      { title: "Output", rows: [["Power", "Up to 7.4 kW"], ["Voltage", "230 Vac ±10%"], ["Current", "< 32 A"], ["Connector", "Type 2"]] },
      ...fixedSpecs("IP65", "Multi-colour LED, LCD display", "PWM / IS17017", false),
    ],
  },
  {
    slug: "nxt-dash-socket", name: "NXT DASH", variant: "AC Charger, Socket", type: "AC", category: "Fixed AC",
    kw: 3.3, connector: "3-pin / industrial socket", ip: "IP65", input: "230 Vac", image: "/images/dash-socket.webp", size: [419,572],
    summary: "A connected AC charging point with a 3-pin or industrial socket, so drivers bring their own cable.",
    highlights: [["Output power", "Up to 3.3 kW"], ["Connector", "3-pin / industrial"], ["Protocol", "OCPP 1.6"], ["Ingress protection", "IP65"]],
    features: [minimal, simple, ["LED light", "For status monitoring"], app, ["AC socket", "3-pin or industrial socket output"]],
    specs: [
      inputSpecs("230 Vac ±10%", "< 16 A"),
      { title: "Output", rows: [["Power", "Up to 3.3 kW"], ["Voltage", "230 Vac ±10%"], ["Current", "< 16 A"], ["Connector", "3-pin / industrial socket"]] },
      ...fixedSpecs("IP65", "Multi-colour LED"),
    ],
  },
  {
    slug: "nxt-slash-type-6-7", name: "NXT SLASH", variant: "DC Fast Charger, Type 6 and Type 7", type: "DC", category: "DC fast",
    kw: 24, connector: "Dual gun Type 6 / Type 7", ip: "IP55", input: "415 Vac", image: "/images/slash-lev.webp", size: [743,866],
    summary: "Dual-gun DC fast charging for light electric vehicles, in any combination of Type 6 and Type 7.",
    highlights: [["Output power", "Up to 24 kW"], ["Connector", "Dual gun Type 6 / 7"], ["Efficiency", "> 95%"], ["Ingress protection", "IP55"]],
    features: [
      rugged, ["Connector holder", "Integrated in the charger design"], install, wireless, touch,
      ["Type 6 / Type 7", "Configurable to any combination of connectors"], rfid,
    ],
    specs: [
      inputSpecs("415 Vac ±10%", "< 40 A"),
      { title: "Output", rows: [["Power", "Up to 24 kW"], ["Voltage", "30–100 Vdc"], ["Current", "< 100 A"], ["Connector", "Dual gun Type 6 / Type 7"], ["Efficiency", "> 95%"]] },
      ...fixedSpecs("IP55", "LCD display", "CAN 2.0B / IS17017"),
    ],
  },
  {
    slug: "nxt-slash-ccs2", name: "NXT SLASH", variant: "DC Fast Charger, Dual Gun CCS2", type: "DC", category: "DC fast",
    kw: 160, connector: "Dual gun CCS2", ip: "IP55", input: "415 Vac", image: "/images/slash-ccs2.webp", size: [741,1085],
    summary: "A freestanding fast charger with two CCS2 guns and a 200–1000 Vdc output range.",
    highlights: [["Output power", "Up to 160 kW"], ["Connector", "Dual gun CCS2"], ["Output voltage", "200–1000 Vdc"], ["Ingress protection", "IP55"]],
    features: [rugged, wireless, touch, rfid, ["CCS2 fast charging connectors", "Two guns for CCS2-compatible vehicles"], estop, install, standalone],
    specs: [
      inputSpecs("415 Vac ±10%", "< 250 A"),
      { title: "Output", rows: [["Power", "Up to 160 kW"], ["Voltage", "200–1000 Vdc"], ["Current", "250 A"], ["Connector", "Dual gun CCS2"], ["Efficiency", "> 95%"]] },
      ...fixedSpecs("IP55", "LCD display", "PLC"),
    ],
  },
  {
    slug: "nxt-x", name: "NXT X", variant: "Universal Charger", type: "Universal", category: "Universal",
    kw: 140, connector: "Type 6, CCS2 and AC socket", ip: "IP55", input: "415 Vac", image: "/images/x.webp", size: [729,1104],
    summary: "Type 6, CCS2 and an AC socket on one unit, so scooters, three-wheelers and cars can share it.",
    highlights: [["Output power", "Up to 140 kW"], ["Connectors", "Type 6, CCS2, AC"], ["Output voltage", "30–1000 Vdc"], ["Ingress protection", "IP55"]],
    features: [
      rugged, wireless, touch, rfid, ["Type 6 fast charging connector", "Compatible with two- and three-wheelers"],
      ["CCS2 fast charging connector", "For CCS2-compatible vehicles"], ["AC socket connector", "For all vehicle segments"], estop, install, standalone,
    ],
    specs: [
      inputSpecs("415 Vac ±10%", "< 230 A"),
      { title: "Output", rows: [["Power", "Up to 140 kW"], ["Voltage", "30–1000 Vdc"], ["Current", "< 250 A"], ["Connector", "Type 6, CCS2 and AC socket"], ["Efficiency", "> 95%"]] },
      ...fixedSpecs("IP55", "LCD display", "CAN 2.0B, PLC"),
    ],
  },
  {
    slug: "nxt-megawatt", name: "NXT MEGAWATT", variant: "DC Fast Charger, Quad Gun CCS2", type: "DC", category: "High power",
    kw: 480, connector: "Quad gun CCS2", ip: "IP55", input: "415 Vac", image: "/images/megawatt.webp", size: [810,900],
    summary: "The most powerful unit in the range, configurable to four CCS2 guns.",
    highlights: [["Output power", "Up to 480 kW"], ["Connector", "Quad gun CCS2"], ["Output voltage", "200–1000 Vdc"], ["Ingress protection", "IP55"]],
    features: [rugged, wireless, touch, rfid, ["CCS2 fast charging connectors", "Configurable to quad CCS2 connectors"], estop, install, standalone],
    specs: [
      inputSpecs("415 Vac ±10%", "< 400 A"),
      { title: "Output", rows: [["Power", "Up to 480 kW"], ["Voltage", "200–1000 Vdc"], ["Current", "< 250 A"], ["Connector", "Quad gun CCS2"], ["Efficiency", "> 95%"]] },
      ...fixedSpecs("IP55", "LCD display", "PLC"),
    ],
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const byPower = [...products].sort((a, b) => a.kw - b.kw);
