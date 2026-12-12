/**
 * A Kerala vallam (traditional wooden fishing boat) seen from directly above.
 * Bow points down the page, so it "sails" toward the content as you scroll.
 * Hull space: x 0–140, y 0–520 (stern at top). The viewBox adds room for oars and wake.
 */

const WOOD = "#C48D58";
const WOOD_DARK = "#8C5A33";
const WOOD_LINE = "#A9743F";
const POST = "#5B3A22";
const GUNWALE = "#02669E";
const HAIR = "#23262B";
const SKIN = "#9A6440";
const FOAM = "#FFFFFF";

function Rower({ x, y, side, shirt, delay }: { x: number; y: number; side: "l" | "r"; shirt: string; delay: number }) {
  const dir = side === "l" ? -1 : 1;
  const lock = side === "l" ? 30 : 110; // oarlock on the gunwale
  const blade = lock + dir * 78;
  return (
    <g>
      {/* oar pivots at the oarlock */}
      <g
        className={side === "l" ? "oar-l" : "oar-r"}
        style={{ transformOrigin: `${lock}px ${y + 4}px`, animationDelay: `${delay}s` }}
      >
        <line x1={x + dir * -6} y1={y + 6} x2={blade} y2={y + 26} stroke={WOOD_DARK} strokeWidth="3.2" strokeLinecap="round" />
        <ellipse cx={blade + dir * 4} cy={y + 27} rx="10" ry="4.5" fill={WOOD_DARK} transform={`rotate(${dir * 14} ${blade + dir * 4} ${y + 27})`} />
      </g>
      {/* arms reaching forward to the oar handle */}
      <path
        d={`M${x - dir * 2} ${y + 3} Q ${x + dir * 8} ${y + 12} ${lock - dir * 4} ${y + 9}`}
        stroke={SKIN}
        strokeWidth="3.6"
        fill="none"
        strokeLinecap="round"
      />
      {/* a rower seen from above: broad back, head leaning toward the bow */}
      <path
        d={`M${x - 15} ${y + 1} Q ${x - 15} ${y - 9} ${x} ${y - 9} Q ${x + 15} ${y - 9} ${x + 15} ${y + 1} Q ${x + 12} ${y + 7} ${x} ${y + 7} Q ${x - 12} ${y + 7} ${x - 15} ${y + 1} Z`}
        fill={shirt}
      />
      <circle cx={x} cy={y + 6} r="7" fill={HAIR} />
    </g>
  );
}

export function Vallam({ className = "" }: { className?: string }) {
  const hull =
    "M70 0 C 86 34 108 96 116 172 C 122 232 122 300 116 360 C 108 432 86 486 70 520 C 54 486 32 432 24 360 C 18 300 18 232 24 172 C 32 96 54 34 70 0 Z";
  const inner =
    "M70 22 C 83 52 101 106 107 174 C 112 232 112 300 107 356 C 101 424 83 472 70 498 C 57 472 39 424 33 356 C 28 300 28 232 33 174 C 39 106 57 52 70 22 Z";
  return (
    <svg viewBox="-70 -190 280 750" className={className} aria-hidden="true" focusable="false">
      {/* wake trailing behind the stern */}
      <g fill="none" stroke={FOAM} strokeLinecap="round">
        <path d="M70 4 L70 -150" strokeWidth="16" strokeOpacity=".28" />
        <path d="M70 4 L70 -90" strokeWidth="8" strokeOpacity=".4" />
      </g>
      {/* bow wave curling off the hull */}
      <g fill="none" stroke={FOAM} strokeLinecap="round" strokeOpacity=".85">
        <path d="M64 512 C 48 500 28 476 6 452" strokeWidth="4" />
        <path d="M76 512 C 92 500 112 476 134 452" strokeWidth="4" />
      </g>

      {/* soft shadow on the water */}
      <path d={hull} transform="translate(5 7)" fill="#0A3D5C" opacity=".18" />

      {/* hull: painted gunwale, then the wooden interior */}
      <path d={hull} fill={GUNWALE} stroke="#0A3D5C" strokeWidth="2" />
      <path d={inner} fill={WOOD} />

      {/* plank lines run bow to stern */}
      <g fill="none" stroke={WOOD_LINE} strokeWidth="1.6" opacity=".9">
        <path d="M70 26 C 78 90 82 200 82 262 C 82 330 78 430 70 494" />
        <path d="M70 26 C 62 90 58 200 58 262 C 58 330 62 430 70 494" />
        <path d="M70 34 C 90 96 96 200 96 262 C 96 330 90 420 70 486" />
        <path d="M70 34 C 50 96 44 200 44 262 C 44 330 50 420 70 486" />
      </g>

      {/* raised end posts */}
      <path d="M70 0 L77 30 Q 70 38 63 30 Z" fill={POST} />
      <path d="M70 520 L77 490 Q 70 482 63 490 Z" fill={POST} />

      {/* thwarts / ribs */}
      <g stroke={WOOD_DARK} strokeWidth="5" strokeLinecap="round">
        <path d="M36 138 H104" />
        <path d="M31 232 H109" />
        <path d="M31 322 H109" />
        <path d="M38 412 H102" />
      </g>

      {/* net heap with floats, amidships */}
      <g>
        <path d="M46 250 C 44 236 58 226 70 230 C 84 226 98 238 94 252 C 100 266 88 284 72 280 C 56 286 40 270 46 250 Z" fill="#DDEBF2" />
        <path d="M50 246 L90 266 M52 262 L88 242 M58 236 L82 280 M82 234 L60 280" stroke="#9DB9C8" strokeWidth="1.2" />
        <circle cx="54" cy="240" r="3.4" fill={FOAM} stroke="#9DB9C8" />
        <circle cx="88" cy="270" r="3.4" fill={FOAM} stroke="#9DB9C8" />
        <circle cx="62" cy="276" r="3.4" fill={FOAM} stroke="#9DB9C8" />
      </g>

      {/* helmsman with steering oar at the stern */}
      <g>
        <line x1="70" y1="72" x2="70" y2="-36" stroke={WOOD_DARK} strokeWidth="3.4" strokeLinecap="round" />
        <ellipse cx="70" cy="-40" rx="5" ry="11" fill={WOOD_DARK} />
        <path d="M60 86 Q 62 74 68 70 M80 86 Q 78 74 72 70" stroke={SKIN} strokeWidth="3.4" fill="none" strokeLinecap="round" />
        <path d="M55 87 Q 55 77 70 77 Q 85 77 85 87 Q 82 93 70 93 Q 58 93 55 87 Z" fill="#075985" />
        <circle cx="70" cy="92" r="7" fill={HAIR} />
      </g>

      {/* four rowers */}
      <Rower x={52} y={150} side="l" shirt="#0369A1" delay={0} />
      <Rower x={88} y={150} side="r" shirt="#0E7490" delay={0} />
      <Rower x={52} y={336} side="l" shirt="#0E7490" delay={-0.25} />
      <Rower x={88} y={336} side="r" shirt="#0369A1" delay={-0.25} />
    </svg>
  );
}
