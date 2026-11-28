import * as k from "./iso/kit";

type P = k.Projection;

const GAP = 86;
const VIEW = { width: 820, height: 470 };

function tools(P: P) {
  const at = (p: k.Point3) => k.iso(p, P);
  const S = (paths: k.SolidPaths, style?: k.SolidStyle) => k.solidSvg(paths, style);
  const L = (d: string, style?: k.LineStyle) => k.lineSvg(d, style);
  const D = (points: k.Flat[], style?: { size?: number; tone?: k.Tone }) => k.dotsSvg(points, style);
  const byDepth = (pts: k.Plane[]) => [...pts].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));
  return { at, S, L, D, byDepth };
}

function basePlate(P: P, plate: k.Plan, strip: k.Plan): string {
  const { at, S, L, D, byDepth } = tools(P);
  const out = [`<path class="iso-halo" d="${k.haloOf(plate, -17, 12, P)}"/>`];
  for (const [x, y] of byDepth(k.corners(plate, 24))) {
    out.push(S(k.cylinder(x, y, 7, -17, 1.6, P, 28), { tone: "lo" }));
    out.push(S(k.cylinder(x, y, 5.4, -15.4, 3.4, P, 28), { tone: "mid" }));
  }
  out.push(S(k.slabOf(plate, -12, 12, P, 8, 1.6), { tone: "mid" }));
  out.push(L(k.planOutline(k.insetPlan(plate, 5), 0, P), { tone: "lo" }));
  const screws = k.corners(plate, 11);
  out.push(L(screws.map(([x, y]) => k.ring(x, y, 2.2, 0, P, 16)).join(""), { tone: "lo" }));
  out.push(D(screws.map(([x, y]) => at([x, y, 0])), { size: 0.5 }));
  out.push(S(k.slabOf(strip, 0, 0.6, P, 3), { tone: "lo", crease: "none" }));
  const ticks = k.topTicks(strip.x + 4, strip.x + strip.w - 4, 5, 5, strip.y + 0.8, 0.6, [2, 3.8], P);
  out.push(L(ticks.minor, { tone: "lo" }), L(ticks.major, { tone: "mid" }));
  return out.join("");
}

function labelPlate(P: P, plan: k.Plan, text: string): string {
  const { S, L } = tools(P);
  return [
    S(k.slabOf(plan, 0, 0.8, P, 3), { tone: "lo", crease: "none" }),
    L(k.planOutline(k.insetPlan(plan, 1.4), 0.8, P, 3), { tone: "faint" }),
    k.faceTextSvg(k.topMatrix([plan.x + 4, plan.y + plan.d / 2 + 1.6], 0.8, P, "x"), text, { size: 4.4, tone: "hi" }),
    L(k.lineOnTop([plan.x + 15, plan.y + plan.d / 2 - 1.5], [plan.x + plan.w - 4, plan.y + plan.d / 2 - 1.5], 0.8, P), { tone: "lo", free: true }),
  ].join("");
}

export interface IsoLine {
  svg: string;
  belt: [number, number];
  stations: number[];
  crateAt: (x: number) => string;
}

export function isoLine(stations: string[], label = "", title = "Схема"): IsoLine {
  const n = stations.length;
  const XS = stations.map((_, i) => (i - (n - 1) / 2) * GAP);
  const half = ((n - 1) / 2) * GAP + 90;
  const PLATE: k.Plan = { x: -half, y: -98, w: half * 2, d: 202, r: 10 };
  const CAB: k.Plan = { x: -half + 48, y: -88, w: 136, d: 50, r: 4 };
  const beltFrom = -half + 26;
  const beltTo = half - 26;
  const P = k.fitProjection(
    [...k.boxCorners(PLATE, -17, 0), [CAB.x, CAB.y, 48], [XS[n - 1], -21, 60], [XS[n - 1], 43, 60]],
    VIEW.width,
    VIEW.height,
    { pad: 22, azimuth: 40 },
  );
  const { at, S, L, D } = tools(P);
  const strip: k.Plan = { x: beltFrom - 2, y: PLATE.y + PLATE.d - 14, w: beltTo - beltFrom + 4, d: 7, r: 1 };
  const out = [basePlate(P, PLATE, strip)];

  XS.forEach((X, i) => out.push(labelPlate(P, { x: X - 16, y: 50, w: 32, d: 12, r: 1.5 }, String(i + 1).padStart(2, "0"))));

  // Signal traces: the controller drives every station.
  XS.forEach((X, i) => {
    const sx = CAB.x + 10 + (i * (CAB.w - 20)) / Math.max(1, n - 1);
    const lane = -22 - i * 4;
    const d = k.onTop([[sx, CAB.y + CAB.d], [sx, lane], [X, lane], [X, -20]], 0, P);
    out.push(L(d, { tone: "faint" }));
    out.push(`<path class="iso-line trace" data-i="${i}" data-tone="blue" d="${d}" style="stroke-width:1.1;opacity:0"/>`);
    out.push(D([at([sx, CAB.y + CAB.d, 0]), at([X, -20, 0])], { size: 0.9, tone: "mid" }));
  });

  out.push(`<path class="iso-halo" d="${k.haloOf(CAB, 0, 30, P)}"/>`);
  out.push(S(k.slabOf(CAB, 0, 4, P, 6, 0.5), { tone: "lo" }));
  const body = k.insetPlan(CAB, 2);
  out.push(S(k.slabOf(body, 4, 34, P, 6, 1.2), { tone: "mid", inner: L(k.sideSeam(body, 30, P, 6), { tone: "faint" }) }));
  if (label) out.push(k.faceTextSvg(k.sideMatrix([body.x + body.w / 2, body.y + body.d], 21, P, "left"), label, { size: 5.4, tone: "hi", anchor: "middle" }));
  for (let i = 0; i < 6; i++) out.push(L(k.planOutline({ x: body.x + 60 + i * 9, y: body.y + 6, w: 4, d: 14, r: 1.8 }, 38, P, 3), { tone: "lo" }));
  out.push(S(k.cylinder(body.x + 30, body.y + 25, 15, 38, 4, P, 48, 0.6), { tone: "hi", crease: "lo" }));
  out.push(L(k.ring(body.x + 30, body.y + 25, 12, 42, P, 48), { tone: "lo" }));

  const post = (X: number, y: number) =>
    S(k.cylinder(X, y, 5, 0, 3, P, 24), { tone: "lo" }) + S(k.cylinder(X, y, 3.2, 3, 43, P, 22), { tone: "mid", crease: "none" });
  XS.forEach((X) => out.push(post(X, -16)));

  const belt: k.Plan = { x: beltFrom, y: -2, w: beltTo - beltFrom, d: 28, r: 3 };
  out.push(S(k.slabOf({ x: belt.x - 4, y: -6, w: belt.w + 8, d: 3, r: 1 }, 4, 11, P, 2, 0.3), { tone: "mid" }));
  out.push(S(k.slabOf({ ...belt, x: belt.x - 2, w: belt.w + 4, y: -3, d: 30 }, 4, 6, P, 4, 0.4), { tone: "mid" }));
  out.push(S(k.slabOf(belt, 10, 2, P, 4), { tone: "lo", crease: "faint" }));
  const slats: string[] = [];
  for (let x = belt.x + 8; x <= belt.x + belt.w - 8; x += 8) slats.push(k.lineOnTop([x, belt.y], [x, belt.y + belt.d], 12, P));
  out.push(L(slats.join(""), { tone: "faint" }));

  const crate = [
    `<path class="iso-halo" d="${k.haloOf({ x: -9, y: 3, w: 18, d: 18, r: 2 }, 12, 0.1, P)}" style="filter:blur(3px);opacity:.5"/>`,
    S(k.slabOf({ x: -10, y: 2, w: 20, d: 20, r: 1.6 }, 12, 15, P, 3, 0.6), { tone: "hi", lit: true, className: "acc" }),
    L(k.lineOnTop([-10, 12], [10, 12], 27, P), { tone: "mid" }),
    L(k.planOutline({ x: -6, y: 4, w: 12, d: 6, r: 0.8 }, 27, P, 2), { tone: "mid" }),
  ].join("");
  const crateAt = (x: number) => k.translateAlong(P, [x, 0, 0]);
  out.push(`<g data-part="crate" transform="${crateAt(beltFrom + 10)}">${crate}</g>`);

  out.push(S(k.slabOf({ x: belt.x - 4, y: 27, w: belt.w + 8, d: 3, r: 1 }, 4, 11, P, 2, 0.3), { tone: "mid" }));

  XS.forEach((X, i) => {
    out.push(post(X, 38));
    out.push(S(k.slabOf({ x: X - 6, y: -21, w: 12, d: 64, r: 2 }, 46, 6, P, 3, 0.5), { tone: "mid" }));
    out.push(D([at([X, -17, 52]), at([X, 39, 52])], { size: 0.5, tone: "mid" }));
    out.push(S(k.cylinder(X, 8, 5, 52, 3, P, 24, 0.4), { tone: "mid" }));
    out.push(`<g class="lamp" data-i="${i}">${S(k.cylinder(X, 8, 3.6, 55, 3, P, 24, 0.5), { tone: "hi", crease: "lo" })}</g>`);
  });

  const svg = k.figureSvg({ width: VIEW.width, height: VIEW.height, label: `${title}: ${stations.join(" → ")}`, body: out });
  return { svg, belt: [beltFrom + 10, beltTo - 10], stations: XS, crateAt };
}
