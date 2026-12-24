/** Side-view vehicles for the charging lane. All face right on a 320 x 120 canvas with the ground at y = 112. */
export type Kind = "sedan" | "suv" | "auto" | "scooter";

const Wheel = ({ x, r }: { x: number; r: number }) => (
  <g transform={`translate(${x} ${112 - r})`}>
    <g className="spin">
      <circle r={r} fill="#15151c" />
      <circle r={r * 0.68} fill="#c9c9d4" />
      <circle r={r * 0.56} fill="#2a2a35" />
      {[0, 72, 144, 216, 288].map((a) => <rect key={a} x={-r * 0.08} y={-r * 0.62} width={r * 0.16} height={r * 0.62} fill="#c9c9d4" transform={`rotate(${a})`} />)}
      <circle r={r * 0.16} fill="#c0f900" />
    </g>
  </g>
);

const Beam = ({ x, y }: { x: number; y: number }) => <path className="beam" d={`M${x} ${y}l110 -16v52z`} fill="url(#beam)" />;

function Sedan() {
  return (
    <>
      <Beam x={302} y={66} />
      <path className="paint" d="M14 84C10 70 14 59 30 54L72 47C94 26 120 15 160 15C198 15 220 28 244 47C276 50 299 56 306 68C310 76 309 84 306 88H276A30 30 0 0 0 216 88H104A30 30 0 0 0 44 88H20Z" />
      <path d="M14 84C10 70 14 59 30 54L72 47C94 26 120 15 160 15C198 15 220 28 244 47C276 50 299 56 306 68C200 58 100 60 14 84Z" fill="#fff" opacity=".16" />
      <path d="M85 47C103 31 124 23 152 22.500V47ZM159 22.500C190 23 209 32 228 47H159Z" fill="#12121a" />
      <path d="M96 45L118 27L128 25L106 45ZM170 45L186 26L194 28L180 45Z" fill="#fff" opacity=".18" />
      <path d="M155 50V84M104 80H216" stroke="#0b0b10" strokeOpacity=".4" strokeWidth="1.500" fill="none" />
      <path d="M134 56h13M196 56h13" stroke="#0b0b10" strokeOpacity=".55" strokeWidth="2.500" strokeLinecap="round" />
      <path d="M104 88H216L214 82H106Z" fill="#0b0b10" opacity=".75" />
      <path d="M282 60C294 61 302 65 305 70L286 67Z" fill="#fff" />
      <path d="M15 62L34 57L32 64L13 69Z" fill="#ff3b3b" />
      <Wheel x={74} r={24} /><Wheel x={246} r={24} />
    </>
  );
}

function Suv() {
  return (
    <>
      <Beam x={304} y={62} />
      <path className="paint" d="M14 86V52C14 45 18 42 24 41L44 13C47 9 52 7 58 7H176C190 7 199 11 208 20L232 42L284 49C300 52 308 61 308 74V88H277A31 31 0 0 0 215 88H105A31 31 0 0 0 43 88H16Z" />
      <path d="M14 56C100 48 210 48 306 64L284 49L232 42H24C18 43 14 46 14 52Z" fill="#fff" opacity=".16" />
      <path d="M40 41L56 17C57 15 60 14 62 14H98V41ZM105 14H154V41H105ZM161 14H174C186 14 193 17 200 24L217 41H161Z" fill="#12121a" />
      <path d="M52 5H172" stroke="#c9c9d4" strokeWidth="3" strokeLinecap="round" />
      <path d="M101 45V84M158 45V84" stroke="#0b0b10" strokeOpacity=".4" strokeWidth="1.500" />
      <path d="M80 53h14M137 53h14" stroke="#0b0b10" strokeOpacity=".55" strokeWidth="2.500" strokeLinecap="round" />
      <path d="M40 88A34 34 0 0 1 108 88H212A34 34 0 0 1 280 88H308V80H284A38 38 0 0 0 208 80H112A38 38 0 0 0 36 80H14V88Z" fill="#0b0b10" opacity=".8" />
      <path d="M280 55L302 60L305 67L284 63Z" fill="#fff" />
      <path d="M14 50H22V66H14Z" fill="#ff3b3b" />
      <Wheel x={74} r={25} /><Wheel x={246} r={25} />
    </>
  );
}

function Auto() {
  return (
    <>
      <Beam x={296} y={74} />
      <path d="M128 60V34C128 20 137 12 152 12H232C244 12 251 17 255 28L268 62H256L245 34C243 28 240 26 234 26H222V62Z" fill="#1c1c26" />
      <path d="M140 26H176V56H140ZM183 26H214V56H183Z" fill="#8f7bd8" opacity=".28" />
      <path d="M238 28L254 62H246L231 28Z" fill="#cfe8ff" opacity=".5" />
      <path className="paint" d="M122 92V58C122 54 125 52 129 52H178V82H222L230 56H256C276 58 292 68 296 84L297 90H290A21.500 21.500 0 0 0 248 94H178A22 22 0 0 0 134 92Z" />
      <path d="M124 64H178V70H124Z" fill="#fff" opacity=".35" />
      <path d="M182 60H212C216 60 218 63 217 67L214 78H182Z" fill="#2a2a35" />
      <path d="M282 68C289 70 293 75 295 80L284 78Z" fill="#fff" />
      <path d="M124 74h6v9h-6z" fill="#ff3b3b" />
      <Wheel x={156} r={18} /><Wheel x={269} r={18} />
    </>
  );
}

function Scooter() {
  return (
    <>
      <Beam x={282} y={56} />
      <path d="M268 94L252 40" stroke="#8a8a98" strokeWidth="5" strokeLinecap="round" />
      <path className="paint" d="M160 74C158 66 164 62 172 62H216C222 62 224 66 222 71L218 84H240L247 50C248 44 254 42 260 45L270 72C272 78 270 82 266 84L250 96H206A20 20 0 0 0 168 88Z" />
      <path d="M162 62C164 55 170 54 178 54H214C220 54 222 58 220 62Z" fill="#1c1c26" />
      <path d="M244 38L262 34" stroke="#1c1c26" strokeWidth="6" strokeLinecap="round" />
      <path d="M262 42L274 46L272 54L264 52Z" fill="#fff" />
      <path d="M158 68h8v7h-8z" fill="#ff3b3b" />
      {/* rider */}
      <path d="M200 56C210 54 226 56 232 62L236 86H226L220 68L196 64Z" fill="#33334a" />
      <path d="M224 84H242V91H224Z" fill="#fff" />
      <path d="M188 58C186 40 194 26 206 25C216 25 220 34 218 44L214 60Z" fill="#6104fa" />
      <path d="M208 32L226 46L248 40" stroke="#7c36ff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="212" cy="13" r="12.500" fill="#c0f900" /><path d="M213 8H224.500C225 13 224 17 222 19H213Z" fill="#12121a" />
      <Wheel x={187} r={17} /><Wheel x={268} r={17} />
    </>
  );
}

const art = { sedan: Sedan, suv: Suv, auto: Auto, scooter: Scooter };
/** Where the plug meets each vehicle. */
export const port: Record<Kind, [number, number]> = { sedan: [262, 57], suv: [264, 52], auto: [268, 66], scooter: [256, 58] };

export function Vehicle({ kind, color }: { kind: Kind; color: string }) {
  const Art = art[kind];
  return <svg className="vehicle" viewBox="0 0 320 120" style={{ "--paint": color } as React.CSSProperties}><Art /></svg>;
}
