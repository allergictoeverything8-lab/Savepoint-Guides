import { places, type Place } from "./atlas-data";

// Hand-drawn orientation map. The paths illustrate regions, not playable roads.
const vermund = "M27 206 L58 182 67 143 91 135 97 92 121 52 159 41 205 74 244 48 280 61 307 36 342 47 375 20 424 18 459 42 505 34 552 50 571 23 636 18 662 52 655 85 688 106 682 139 721 148 736 187 721 213 728 243 694 257 676 285 636 281 607 311 554 319 545 304 526 307 502 299 482 311 471 333 433 345 414 328 420 314 394 293 369 302 350 290 321 313 316 337 273 377 238 362 213 324 189 333 172 305 142 307 115 273 82 277 67 302 34 295 40 264 21 239 Z";
const battahl = "M34 295 L67 302 82 277 115 273 142 307 172 305 189 333 213 324 238 362 273 377 292 398 281 420 305 443 300 469 270 481 268 509 239 518 221 540 253 567 248 595 220 631 175 617 164 592 139 605 102 589 75 602 46 581 22 594 18 553 39 521 16 479 36 441 26 416 51 379 36 347 55 326 Z";
const agamen = "M267 606 L290 574 323 562 354 573 399 554 442 569 485 542 516 552 557 518 598 505 614 522 666 511 716 537 704 581 719 604 681 631 646 614 616 626 588 618 565 634 523 621 498 642 459 648 430 686 395 697 359 680 366 656 336 646 306 653 287 627 Z";
const land = [vermund, battahl, agamen];

export const width = 760;
export const height = 720;

export function frameFor(markers: Place[], zoom: number, focus: Place | undefined) {
  const xs = markers.map(id => places[id][1]);
  const ys = markers.map(id => places[id][2]);
  const left = Math.min(...xs), right = Math.max(...xs);
  const top = Math.min(...ys), bottom = Math.max(...ys);
  const fit = markers.length
    ? Math.max(0.52, (right - left + 170) / width, (bottom - top + 140) / height)
    : 1;
  const scale = zoom === 0 ? 1 : zoom === 1 ? Math.min(1, fit) : 0.38;
  const w = width * scale, h = height * scale;
  const cx = zoom === 2 && focus ? places[focus][1] : (left + right) / 2;
  const cy = zoom === 2 && focus ? places[focus][2] : (top + bottom) / 2;
  const x = markers.length ? Math.min(width - w, Math.max(0, cx - w / 2)) : 0;
  const y = markers.length ? Math.min(height - h, Math.max(0, cy - h / 2)) : 0;
  return { x, y, w, h };
}

const mountains = [[97,147],[156,61],[193,83],[223,125],[180,308],[243,289],[300,32],[464,39],[652,133],[408,182],[329,236],[540,83],[502,205],[64,385],[111,453],[187,569],[199,594],[429,588],[661,556],[621,591],[458,625]];
const woods = [[363,56],[274,80],[329,143],[244,163],[377,122],[295,201],[350,247],[520,151],[629,197],[668,225],[565,232],[395,267],[139,208],[250,247],[506,260],[396,105]];
const towns: Place[] = ["melve", "vernworth", "harve", "border", "bakbattahl", "arbor", "camp"];

export function Terrain({ markers, frame, drained, route }: {
  markers: Place[];
  frame: ReturnType<typeof frameFor>;
  drained: boolean;
  route: boolean;
}) {
  return (
    <svg viewBox={`${frame.x} ${frame.y} ${frame.w} ${frame.h}`} aria-hidden="true" focusable="false">
      <defs>
        <pattern id="atlas-grid" width="52" height="52" patternUnits="userSpaceOnUse">
          <path d="M0 52V0H52" fill="none" stroke="#b8e7de" strokeOpacity=".11" strokeWidth="1"/>
          <path d="M0 3V0H3" fill="none" stroke="#b8e7de" strokeOpacity=".23" strokeWidth="1"/>
        </pattern>
        <pattern id="atlas-stipple" width="11" height="9" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="4" r=".65" fill="#ecedbd" opacity=".17" />
          <circle cx="8" cy="7" r=".8" fill="#12160f" opacity=".27" />
        </pattern>
        <g id="atlas-range" stroke="#181c16" strokeWidth="1.4" strokeLinejoin="round">
          <path d="M-22 9 -9 -8 2 9 M0 9 13 -5 22 9" fill="#141c17" fillOpacity=".36"/>
          <path d="M-14 11 1 -16 15 11" fill="#161d17" fillOpacity=".36"/>
          <path d="M-8 2 1 -16 8 -3 1 -8 -2 -4 -3 -6Z" fill="#d8dcb6" stroke="none" opacity=".46"/>
          <path d="M1 -6 10 10 M2 0 7 10 M2 6 4 10" opacity=".74"/>
        </g>
        <g id="atlas-pines" fill="#162c22" stroke="#77966b" strokeWidth=".7">
          <path d="M-20 8 -13 -7 -6 8Z M6 8 13 -6 20 8Z M-8 11 0 -10 8 11Z"/>
        </g>
      </defs>
      <rect width={width} height={height} fill={drained ? "#30252a" : "#112728"} />
      {land.map((d, i) => (
        <g key={i} strokeLinejoin="round">
          {[25,13].map(w => <path key={w} d={d} fill="none" stroke="#94d3c6" opacity=".055" strokeWidth={w} />)}
          <path d={d} fill={["#344a36","#594332","#503832"][i]} stroke="#bdc394" strokeOpacity=".69" strokeWidth="1.7" />
          <path d={d} fill="url(#atlas-stipple)" />
        </g>
      ))}
      <g fill="none" stroke={drained ? "#533438" : "#192f30"} strokeLinecap="round">
        <path d="M619 38 Q624 83 573 84 T553 140 Q592 169 568 187 T603 226 Q616 257 590 266 L605 312" strokeWidth="6"/>
        <path d="M306 94 Q311 161 351 160 T387 225 Q389 246 431 263 T484 311 M155 275 Q166 337 227 374 T245 475" strokeWidth="3"/>
      </g>
      {mountains.map(([x,y]) => <use key={x} href="#atlas-range" x={x} y={y} opacity=".7" />)}
      {woods.map(([x,y]) => <use key={x} href="#atlas-pines" x={x} y={y} opacity=".83"/>)}
      <rect width={width} height={height} fill="url(#atlas-grid)"/>
      <g textAnchor="middle" className="atlas-regions">
        <text x="483" y="185">VERMUND</text>
        <text x="144" y="424">BATTAHL</text>
        <text x="520" y="674">AGAMEN</text>
      </g>
      <g transform="translate(665 404)" textAnchor="middle" fill="#c0c7ae">
        <circle r="32" fill="none" stroke="currentColor" opacity=".21" />
        <circle r="26" fill="none" stroke="currentColor" opacity=".31" strokeDasharray="2 6.17"/>
        <path d="M0 -35 7 -7 30 0 7 7 0 35 -7 7 -30 0 -7 -7Z" opacity=".6"/>
        <path d="M0 0V-35L7 -7Z M0 0V35L-7 7Z M0 0H30L7 7Z M0 0H-30L-7 -7Z"/>
        <text y="-42" fontSize="16">N</text>
      </g>
      {towns.filter(id => !markers.includes(id)).map(id => {
        const [name, x, y] = places[id];
        return (
          <g key={id} transform={`translate(${x} ${y})`}>
            <path fill="#e1e0bc" d="M0 -5 5 0 0 5 -5 0Z" />
            <text y="21" className="atlas-town" textAnchor="middle">{name}</text>
          </g>
        );
      })}
      {markers.length > 1 && route && (
        <polyline points={markers.map(id => places[id].slice(1).join(",")).join(" ")}
          fill="none" stroke="var(--accent)" strokeWidth="2" vectorEffect="non-scaling-stroke"
          strokeDasharray="4 6" strokeLinecap="round" opacity=".78" />
      )}
    </svg>
  );
}
