export const vehicles = [
  { id: "light", label: "Two- and three-wheelers" },
  { id: "car", label: "Cars" },
  { id: "mixed", label: "A mix of both" },
] as const;

export const places = [
  { id: "portable", label: "Anywhere, I need it portable" },
  { id: "fixed", label: "Home, office or shop" },
  { id: "public", label: "A public fast-charging site" },
  { id: "hub", label: "A full stop with a lounge" },
] as const;

export type Vehicle = (typeof vehicles)[number]["id"];
export type Place = (typeof places)[number]["id"];
export type Pick = { href: string; name: string; variant: string; image: string; why: string; also?: { href: string; label: string } };

const p = (slug: string, name: string, variant: string, image: string, why: string, also?: [string, string]): Pick => ({
  href: `/products/${slug}`, name, variant, image: `/images/${image}.webp`, why,
  also: also && { href: also[0], label: also[1] },
});

const hub: Pick = {
  href: "/nxt-hyphen", name: "NXT HYPHEN", variant: "EV Charging Hub", image: "/images/hyphen.webp",
  why: "Two charger bays you configure for your vehicles, with an air-conditioned lounge, refreshments and restrooms.",
};

const picks: Record<Vehicle, Record<Exclude<Place, "hub">, Pick>> = {
  light: {
    portable: p("nxt-dot-dc", "NXT DOT", "DC Portable, 3.3 kW", "dot-dc", "It has a grab handle, an IP67 casing and an output connector configured for your vehicle."),
    fixed: p("nxt-dash-socket", "NXT DASH", "AC Socket, 3.3 kW", "dash-socket", "A 3-pin or industrial socket lets drivers plug in with their own cable."),
    public: p("nxt-slash-type-6-7", "NXT SLASH", "Type 6 / Type 7, 24 kW", "slash-lev", "Two guns, in any mix of Type 6 and Type 7, built for light electric vehicles."),
  },
  car: {
    portable: p("nxt-dot-ac", "NXT DOT", "AC Portable, 7.4 kW", "dot-ac", "A Type 2 charger you can carry, with a rugged IP67 casing."),
    fixed: p("nxt-dash-type-2", "NXT DASH", "AC Type 2, 7.4 kW", "dash-type2", "A Type 2 charger with a built-in connector holder and mobile app control."),
    public: p("nxt-slash-ccs2", "NXT SLASH", "Dual Gun CCS2, 160 kW", "slash-ccs2", "Two CCS2 guns on one freestanding unit.", ["/products/nxt-megawatt", "Need four guns? See NXT MEGAWATT, up to 480 kW"]),
  },
  mixed: {
    portable: p("nxt-dot-ac", "NXT DOT", "AC Portable, 7.4 kW", "dot-ac", "Type 2 output for cars, with attachments for different applications.", ["/products/nxt-dot-dc", "For low-voltage DC vehicles, see the DC version"]),
    fixed: p("nxt-dash-type-2", "NXT DASH", "AC Type 2, 7.4 kW", "dash-type2", "Type 2 suits cars. Pair it with the socket version for two- and three-wheelers.", ["/products/nxt-dash-socket", "See the NXT DASH socket version"]),
    public: p("nxt-x", "NXT X", "Universal Charger, 140 kW", "x", "Type 6, CCS2 and an AC socket share one unit, so every vehicle can use it."),
  },
};

export const recommend = (v: Vehicle, place: Place): Pick => (place === "hub" ? hub : picks[v][place]);
