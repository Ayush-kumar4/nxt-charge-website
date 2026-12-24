/** The idea behind the design: power is drawn as width. The stronger the charger, the wider and heavier its name. */

/** Where a charger sits in the range, from 0 (3.3 kW) to 1 (480 kW). Logarithmic, so the small ones still differ. */
export const share = (kw: number) => Math.max(0, Math.min(1, Math.log(kw / 3.3) / Math.log(480 / 3.3)));

/** Letter width (%) and weight for a share of the range. The .power class in globals.css uses the same numbers. */
export const axes = (t: number): [width: number, weight: number] => [76 + 42 * t, 300 + 560 * t];

/** Style for any element with class "power". */
export const power = (kw: number) => ({ "--t": share(kw).toFixed(3) }) as React.CSSProperties;
