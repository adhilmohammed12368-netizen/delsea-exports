import { useId } from "react";
import ribbon from "@/assets/web/plate/ribbon.webp";
import jacket from "@/assets/web/plate/leather-jacket.webp";
import octopus from "@/assets/web/plate/octopus.webp";
import shrimp from "@/assets/web/plate/thelly.webp";

// For new, transparent photos, import them here and set the corresponding
// entry below to the import. The catalogue photos and masks stay intact.
const overrides: Partial<Record<number, string>> = {};

// Source photos stay shared with the catalogue. Only Featured clips the view.
// Coordinates are relative to a 560 x 560 layout, regardless of device size.
const photos = [
  {
    src: ribbon, view: "35 184 514 190",
    outline: `M41 255 C43 232 97 205 132 198 Q180 186 237 197
      C284 207 333 229 374 232 L420 234 Q442 234 463 251
      L504 272 L526 281 Q532 284 535 294 L538 299 L542 307
      Q541 312 525 311 L401 303 C322 301 305 288 243 272
      C171 255 128 266 88 284 Q134 293 172 300
      C271 333 333 335 409 343 L490 354 Q517 357 536 368
      Q513 357 488 356 Q440 351 409 348 L229 348
      C148 346 66 343 51 323 Q37 310 41 255Z`,
  },
  {
    src: jacket, view: "20 166 537 220",
    outline: `M27 270 Q39 249 69 225 Q95 203 144 195 L153 194
      L192 181 L160 194 Q216 188 266 201 L298 198
      C335 201 399 252 433 265 L449 267 Q459 266 491 250
      Q518 237 546 244 L544 258 L541 271 Q543 302 547 321
      C508 333 475 301 446 301 C416 300 356 364 299 370
      Q278 372 254 353 L241 352 Q218 363 139 350
      Q101 344 58 316 Q35 299 27 278Z`,
  },
  { src: octopus, view: "70 114 420 395", outline: "" },
  { src: shrimp, view: "44 77 453 410", outline: "" },
];

export const photoSources = photos.map((photo, index) => overrides[index] || photo.src);

export function Artwork({ art }: { art: number }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  if (overrides[art]) {
    return <img className="ft-art" src={overrides[art]} alt="" draggable={false} />;
  }
  const photo = photos[art];
  return (
    <svg className="ft-art" viewBox={photo.view} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={`crop-${id}`}>
          {photo.outline ? <path d={photo.outline}/> :
            <circle cx={art === 2 ? 277 : 280} cy={art === 2 ? 287 : 267} r={art === 2 ? 225 : 236}/>}
        </clipPath>
        {/* The plate also shows between the tentacles and shrimp. Key those gaps
            by blue dominance while passing the photo's RGB channels through. */}
        <filter id={`key-${id}`} colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values={photo.outline
            ? "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  9 0 -9 1.65 0"
            : "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  14 0 -14 1 0"}/>
        </filter>
      </defs>
      <g clipPath={`url(#crop-${id})`}>
        <image width="560" height="560" href={photo.src}
          filter={`url(#key-${id})`}/>
      </g>
    </svg>
  );
}
