"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  Layers,
  PenTool,
  RotateCcw,
  Scan,
  ShieldCheck,
  Square,
  Trash2,
} from "lucide-react";

type LayerMode = "draw" | "raw" | "boxes" | "segmentation" | "keypoints" | "qa";
type DrawTool = "box" | "polygon";
type LabelClass = "vehicle" | "pedestrian" | "traffic_signal" | "plate_ocr" | "unassigned";

interface DrawnBox {
  id: string;
  kind: "box";
  category: LabelClass;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface DrawnPolygon {
  id: string;
  kind: "polygon";
  category: LabelClass;
  points: [number, number][];
}

type DrawnShape = DrawnBox | DrawnPolygon;

interface QaFlag {
  shapeId: string;
  code: string;
  severity: "error" | "warning";
  message: string;
}

const TARGET_GROUND_TRUTH: {
  category: Exclude<LabelClass, "unassigned">;
  x: number;
  y: number;
  w: number;
  h: number;
}[] = [
  { category: "vehicle", x: 118, y: 236, w: 282, h: 132 },
  { category: "pedestrian", x: 488, y: 194, w: 64, h: 176 },
  { category: "traffic_signal", x: 614, y: 80, w: 48, h: 114 },
  { category: "plate_ocr", x: 231, y: 299, w: 54, h: 24 },
];

const LAYERS: { id: LayerMode; label: string; desc: string }[] = [
  {
    id: "draw",
    label: "Draw & QA",
    desc: "Drag a bounding box or click polygon points directly on the frame to test live QA checks.",
  },
  { id: "raw", label: "Raw Input", desc: "Unlabeled source frame prior to taxonomy processing." },
  { id: "boxes", label: "Bounding Boxes", desc: "Tight 2D spatial localization with class & occlusion metadata." },
  { id: "segmentation", label: "Polygon Segmentation", desc: "Pixel-contour regions separating objects from background." },
  { id: "keypoints", label: "Keypoints & OCR", desc: "Landmark vertices and structured optical text region extraction." },
  { id: "qa", label: "QA Reference", desc: "Calibrated baseline passing all spatial & schema checks." },
];

function computeIoU(
  a: { x: number; y: number; w: number; h: number },
  b: { x: number; y: number; w: number; h: number }
): number {
  const x1 = Math.max(a.x, b.x);
  const y1 = Math.max(a.y, b.y);
  const x2 = Math.min(a.x + a.w, b.x + b.w);
  const y2 = Math.min(a.y + a.h, b.y + b.h);
  const inter = Math.max(0, x2 - x1) * Math.max(0, y2 - y1);
  if (inter <= 0) return 0;
  const union = a.w * a.h + b.w * b.h - inter;
  return union > 0 ? inter / union : 0;
}

function polygonBounds(pts: [number, number][]) {
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const minX = Math.min(...xs);
  const minY = Math.min(...ys);
  return {
    x: minX,
    y: minY,
    w: Math.max(...xs) - minX,
    h: Math.max(...ys) - minY,
  };
}

function validateAnnotations(shapes: DrawnShape[]): QaFlag[] {
  const flags: QaFlag[] = [];
  const boxes = shapes.filter((s): s is DrawnBox => s.kind === "box");

  for (const shape of shapes) {
    if (shape.category === "unassigned") {
      flags.push({
        shapeId: shape.id,
        code: "MISSING_CATEGORY",
        severity: "error",
        message: `${shape.id}: Class label is unassigned — assign a taxonomy category.`,
      });
    }

    const bounds =
      shape.kind === "box"
        ? { x: shape.x, y: shape.y, w: shape.w, h: shape.h }
        : polygonBounds(shape.points);

    if (shape.kind === "polygon" && shape.points.length < 3) {
      flags.push({
        shapeId: shape.id,
        code: "INVALID_POLYGON",
        severity: "error",
        message: `${shape.id}: Polygon requires at least 3 vertices.`,
      });
      continue;
    }

    if (bounds.w < 18 || bounds.h < 18) {
      flags.push({
        shapeId: shape.id,
        code: "AREA_TOO_SMALL",
        severity: "error",
        message: `${shape.id}: Geometry (${Math.round(bounds.w)}×${Math.round(bounds.h)}px) is below minimum 18px threshold.`,
      });
      continue;
    }

    // Match against closest target ground truth
    let bestMatch: { target: (typeof TARGET_GROUND_TRUTH)[number]; iou: number } | null =
      null;
    for (const gt of TARGET_GROUND_TRUTH) {
      const iou = computeIoU(bounds, gt);
      if (!bestMatch || iou > bestMatch.iou) {
        bestMatch = { target: gt, iou };
      }
    }

    if (!bestMatch || bestMatch.iou < 0.12) {
      flags.push({
        shapeId: shape.id,
        code: "NO_TARGET_MATCH",
        severity: "warning",
        message: `${shape.id}: Drawn over background without matching a scene target.`,
      });
    } else {
      const gt = bestMatch.target;
      if (shape.category !== "unassigned" && shape.category !== gt.category) {
        flags.push({
          shapeId: shape.id,
          code: "CLASS_MISMATCH",
          severity: "error",
          message: `${shape.id}: Labeled "${shape.category}", but spatial region overlaps "${gt.category}".`,
        });
      }
      const extraPad =
        Math.max(0, gt.x - bounds.x) +
        Math.max(0, gt.y - bounds.y) +
        Math.max(0, bounds.x + bounds.w - (gt.x + gt.w)) +
        Math.max(0, bounds.y + bounds.h - (gt.y + gt.h));
      if (extraPad > 58) {
        flags.push({
          shapeId: shape.id,
          code: "EXCESSIVE_PADDING",
          severity: "warning",
          message: `${shape.id}: Loose margin detected (+${Math.round(extraPad)}px excess border around ${gt.category}).`,
        });
      }
    }
  }

  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      const iou = computeIoU(boxes[i], boxes[j]);
      if (iou > 0.65 && boxes[i].category === boxes[j].category) {
        flags.push({
          shapeId: boxes[j].id,
          code: "IOU_DUPLICATE",
          severity: "error",
          message: `${boxes[j].id}: ${(iou * 100).toFixed(0)}% IoU collision with ${boxes[i].id} (duplicate label).`,
        });
      }
    }
  }

  return flags;
}

export function AnnotationStudioLab({
  defaultMode = "draw",
}: {
  defaultMode?: LayerMode;
}) {
  const [mode, setMode] = useState<LayerMode>(defaultMode);
  const [format, setFormat] = useState<"coco" | "yolo">("coco");
  const [tool, setTool] = useState<DrawTool>("box");
  const [activeClass, setActiveClass] = useState<LabelClass>("vehicle");
  const [shapes, setShapes] = useState<DrawnShape[]>([
    {
      id: "ann_1",
      kind: "box",
      category: "vehicle",
      x: 118,
      y: 236,
      w: 282,
      h: 132,
    },
    {
      id: "ann_2",
      kind: "box",
      category: "pedestrian",
      x: 454,
      y: 168,
      w: 132,
      h: 222,
    },
  ]);

  const [dragStart, setDragStart] = useState<[number, number] | null>(null);
  const [dragCurrent, setDragCurrent] = useState<[number, number] | null>(null);
  const [polyDraft, setPolyDraft] = useState<[number, number][]>([]);
  const shapeCounter = useRef(3);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const qaFlags = useMemo(() => validateAnnotations(shapes), [shapes]);
  const flaggedIds = useMemo(
    () => new Set(qaFlags.map((f) => f.shapeId)),
    [qaFlags]
  );

  const showBoxes = mode === "boxes" || mode === "qa";
  const showSeg = mode === "segmentation";
  const showKeypoints = mode === "keypoints";
  const showQa = mode === "qa";
  const isDrawMode = mode === "draw";

  const getSvgCoords = (e: React.MouseEvent<SVGSVGElement>): [number, number] => {
    const svg = svgRef.current;
    if (!svg) return [0, 0];
    const rect = svg.getBoundingClientRect();
    const x = Math.max(0, Math.min(800, ((e.clientX - rect.left) / rect.width) * 800));
    const y = Math.max(0, Math.min(440, ((e.clientY - rect.top) / rect.height) * 440));
    return [Math.round(x), Math.round(y)];
  };

  const handleSvgMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!isDrawMode) return;
    const pt = getSvgCoords(e);
    if (tool === "box") {
      setDragStart(pt);
      setDragCurrent(pt);
    } else {
      // Polygon click
      setPolyDraft((prev) => [...prev, pt]);
    }
  };

  const handleSvgMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!isDrawMode || tool !== "box" || !dragStart) return;
    setDragCurrent(getSvgCoords(e));
  };

  const handleSvgMouseUp = () => {
    if (!isDrawMode || tool !== "box" || !dragStart || !dragCurrent) return;
    const x = Math.min(dragStart[0], dragCurrent[0]);
    const y = Math.min(dragStart[1], dragCurrent[1]);
    const w = Math.abs(dragCurrent[0] - dragStart[0]);
    const h = Math.abs(dragCurrent[1] - dragStart[1]);
    setDragStart(null);
    setDragCurrent(null);

    if (w < 4 && h < 4) return; // ignore accidental single click
    const id = `ann_${shapeCounter.current++}`;
    setShapes((prev) => [
      ...prev,
      { id, kind: "box", category: activeClass, x, y, w, h },
    ]);
  };

  const finishPolygon = () => {
    if (polyDraft.length < 3) return;
    const id = `ann_${shapeCounter.current++}`;
    setShapes((prev) => [
      ...prev,
      { id, kind: "polygon", category: activeClass, points: polyDraft },
    ]);
    setPolyDraft([]);
  };

  const injectSampleErrors = () => {
    setMode("draw");
    setShapes([
      {
        id: `ann_${shapeCounter.current++}`,
        kind: "box",
        category: "vehicle",
        x: 92,
        y: 212,
        w: 342,
        h: 175,
      },
      {
        id: `ann_${shapeCounter.current++}`,
        kind: "box",
        category: "unassigned",
        x: 614,
        y: 80,
        w: 48,
        h: 114,
      },
      {
        id: `ann_${shapeCounter.current++}`,
        kind: "box",
        category: "pedestrian",
        x: 492,
        y: 202,
        w: 12,
        h: 14,
      },
    ]);
  };

  const loadCleanBaseline = () => {
    setMode("draw");
    setShapes([
      { id: "ann_1", kind: "box", category: "vehicle", x: 118, y: 236, w: 282, h: 132 },
      { id: "ann_2", kind: "box", category: "pedestrian", x: 488, y: 194, w: 64, h: 176 },
      { id: "ann_3", kind: "box", category: "traffic_signal", x: 614, y: 80, w: 48, h: 114 },
    ]);
  };

  const previewRect =
    dragStart && dragCurrent
      ? {
          x: Math.min(dragStart[0], dragCurrent[0]),
          y: Math.min(dragStart[1], dragCurrent[1]),
          w: Math.abs(dragCurrent[0] - dragStart[0]),
          h: Math.abs(dragCurrent[1] - dragStart[1]),
        }
      : null;

  const cocoOutput = useMemo(
    () => ({
      image: { id: 1042, width: 800, height: 440, split: "validation" },
      qa_status: qaFlags.length === 0 ? "PASS" : "FLAGGED",
      qa_flag_count: qaFlags.length,
      annotations: isDrawMode
        ? shapes.map((s) =>
            s.kind === "box"
              ? { id: s.id, category: s.category, bbox: [s.x, s.y, s.w, s.h] }
              : { id: s.id, category: s.category, segmentation: [s.points.flat()] }
          )
        : TARGET_GROUND_TRUTH.map((t, i) => ({
            id: i + 1,
            category: t.category,
            bbox: [t.x, t.y, t.w, t.h],
          })),
    }),
    [isDrawMode, qaFlags.length, shapes]
  );

  const yoloOutput = useMemo(() => {
    const classMap: Record<string, number> = {
      vehicle: 0,
      pedestrian: 1,
      traffic_signal: 2,
      plate_ocr: 3,
      unassigned: -1,
    };
    if (!isDrawMode) {
      return [
        `# YOLO normalized coordinates (${mode})`,
        `0 0.3237 0.6863 0.3525 0.3000 # vehicle`,
        `1 0.6500 0.6409 0.0800 0.4000 # pedestrian`,
        `2 0.7975 0.3113 0.0600 0.2590 # traffic_signal`,
      ].join("\n");
    }
    return [
      `# Live YOLO export (${shapes.length} shapes, ${qaFlags.length} QA flags)`,
      ...shapes.map((s) => {
        const b = s.kind === "box" ? s : polygonBounds(s.points);
        const cx = ((b.x + b.w / 2) / 800).toFixed(4);
        const cy = ((b.y + b.h / 2) / 440).toFixed(4);
        const nw = (b.w / 800).toFixed(4);
        const nh = (b.h / 440).toFixed(4);
        return `${classMap[s.category] ?? -1} ${cx} ${cy} ${nw} ${nh} # ${s.category} (${s.kind})`;
      }),
    ].join("\n");
  }, [isDrawMode, mode, qaFlags.length, shapes]);

  return (
    <div className="glass-surface overflow-hidden rounded-2xl p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(196,171,228,0.12)] pb-5">
        <div>
          <span className="text-xs font-medium text-[#C4ABE4]">
            VisionGuard Visual Annotation Studio
          </span>
          <h3 className="mt-1 font-display text-xl font-semibold text-[#FFFFFF]">
            Draw Boxes or Polygons &amp; See Instant Quality Checks
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {LAYERS.map((layer) => (
            <button
              key={layer.id}
              type="button"
              onClick={() => setMode(layer.id)}
              className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium transition ${
                mode === layer.id
                  ? "border border-[#C4ABE4]/50 bg-[#8B5CF6]/25 text-[#FFFFFF]"
                  : "border border-[rgba(196,171,228,0.14)] bg-[#0B061B] text-[#A89DC2] hover:text-[#FFFFFF]"
              }`}
            >
              {layer.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Draw Toolbar */}
      {isDrawMode && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[rgba(196,171,228,0.15)] bg-[#060310] px-4 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setTool("box");
                setPolyDraft([]);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                tool === "box"
                  ? "bg-[#8B5CF6] text-[#030108]"
                  : "border border-[rgba(196,171,228,0.16)] bg-[#0B061B] text-[#EDE5FA]"
              }`}
            >
              <Square className="h-3.5 w-3.5" /> Bounding Box
            </button>
            <button
              type="button"
              onClick={() => setTool("polygon")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                tool === "polygon"
                  ? "bg-[#8B5CF6] text-[#030108]"
                  : "border border-[rgba(196,171,228,0.16)] bg-[#0B061B] text-[#EDE5FA]"
              }`}
            >
              <PenTool className="h-3.5 w-3.5" /> Polygon
            </button>

            {tool === "polygon" && polyDraft.length >= 3 && (
              <button
                type="button"
                onClick={finishPolygon}
                className="rounded-lg bg-emerald-400 px-3 py-1.5 text-xs font-semibold text-[#030108] hover:bg-emerald-300"
              >
                Close Polygon ({polyDraft.length} pts)
              </button>
            )}

            <select
              aria-label="Select annotation class"
              value={activeClass}
              onChange={(e) => setActiveClass(e.target.value as LabelClass)}
              className="rounded-lg border border-[rgba(196,171,228,0.2)] bg-[#0B061B] px-2.5 py-1.5 text-xs text-[#FFFFFF] focus:border-[#C4ABE4] focus:outline-none"
            >
              <option value="vehicle">Class: vehicle</option>
              <option value="pedestrian">Class: pedestrian</option>
              <option value="traffic_signal">Class: traffic_signal</option>
              <option value="plate_ocr">Class: plate_ocr</option>
              <option value="unassigned">Class: unassigned (test QA)</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={injectSampleErrors}
              className="rounded-lg border border-amber-400/35 bg-amber-950/30 px-2.5 py-1.5 text-[11.5px] font-medium text-amber-200 hover:bg-amber-950/50"
            >
              Test Flawed Batch
            </button>
            <button
              type="button"
              onClick={loadCleanBaseline}
              className="rounded-lg border border-emerald-400/35 bg-emerald-950/30 px-2.5 py-1.5 text-[11.5px] font-medium text-emerald-200 hover:bg-emerald-950/50"
            >
              Load Clean Pass
            </button>
            <button
              type="button"
              onClick={() => setShapes((prev) => prev.slice(0, -1))}
              disabled={shapes.length === 0}
              className="inline-flex items-center gap-1 rounded-lg border border-[rgba(196,171,228,0.16)] bg-[#0B061B] px-2.5 py-1.5 text-[11.5px] text-[#A89DC2] hover:text-[#FFFFFF] disabled:opacity-40"
            >
              <RotateCcw className="h-3 w-3" /> Undo
            </button>
            <button
              type="button"
              onClick={() => {
                setShapes([]);
                setPolyDraft([]);
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-[rgba(196,171,228,0.16)] bg-[#0B061B] px-2.5 py-1.5 text-[11.5px] text-[#A89DC2] hover:text-[#FFFFFF]"
            >
              <Trash2 className="h-3 w-3" /> Clear
            </button>
          </div>
        </div>
      )}

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Visual Canvas */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-xl border border-[rgba(196,171,228,0.18)] bg-[#040819]">
            <svg
              ref={svgRef}
              viewBox="0 0 800 440"
              onMouseDown={handleSvgMouseDown}
              onMouseMove={handleSvgMouseMove}
              onMouseUp={handleSvgMouseUp}
              onDoubleClick={() => {
                if (isDrawMode && tool === "polygon" && polyDraft.length >= 3) {
                  finishPolygon();
                }
              }}
              className={`block h-auto w-full select-none ${
                isDrawMode ? "cursor-crosshair" : ""
              }`}
              role="img"
              aria-label="Interactive computer vision annotation demonstration canvas"
            >
              <defs>
                <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#091334" />
                  <stop offset="100%" stopColor="#030108" />
                </linearGradient>
                <linearGradient id="roadGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0D1633" />
                  <stop offset="100%" stopColor="#090517" />
                </linearGradient>
              </defs>

              <rect width="800" height="270" fill="url(#skyGrad)" />
              <rect y="270" width="800" height="170" fill="url(#roadGrad)" />
              <rect x="40" y="130" width="90" height="140" fill="#0B132E" />
              <rect x="150" y="95" width="110" height="175" fill="#0E183A" />
              <rect x="300" y="140" width="80" height="130" fill="#0B132E" />
              <rect x="520" y="110" width="120" height="160" fill="#0E183A" />
              <rect x="665" y="135" width="95" height="135" fill="#0B132E" />
              <line x1="0" y1="270" x2="800" y2="270" stroke="rgba(196,171,228,0.22)" />
              <line x1="80" y1="435" x2="360" y2="270" stroke="rgba(196,171,228,0.25)" strokeDasharray="10 8" strokeWidth="2" />
              <line x1="720" y1="435" x2="440" y2="270" stroke="rgba(196,171,228,0.25)" strokeDasharray="10 8" strokeWidth="2" />

              {/* Subject 1: Autonomous Vehicle */}
              <g>
                <path
                  d="M125 320 L155 245 L285 240 L345 275 L395 285 L395 342 L120 342 Z"
                  fill="#192858"
                  stroke="#39529E"
                  strokeWidth="1.5"
                />
                <path d="M168 253 L278 249 L325 276 L158 278 Z" fill="#0A122C" />
                <circle cx="178" cy="342" r="24" fill="#070C1D" stroke="#70648A" strokeWidth="4" />
                <circle cx="342" cy="342" r="24" fill="#070C1D" stroke="#70648A" strokeWidth="4" />
                <rect x="235" y="303" width="46" height="16" rx="2" fill="#EDE5FA" fillOpacity="0.85" />
                <text x="241" y="314" fontSize="9" fill="#030108" fontFamily="monospace" fontWeight="bold">
                  NG-402
                </text>
              </g>

              {/* Subject 2: Pedestrian */}
              <g>
                <circle cx="520" cy="212" r="14" fill="#2A3E7D" />
                <path
                  d="M500 232 L540 232 L548 298 L533 298 L530 364 L516 364 L514 304 L506 364 L492 364 L496 298 Z"
                  fill="#23356E"
                />
              </g>

              {/* Subject 3: Traffic Signal */}
              <g>
                <rect x="634" y="190" width="8" height="82" fill="#26366B" />
                <rect x="618" y="84" width="40" height="106" rx="6" fill="#131E44" stroke="#39529E" />
                <circle cx="638" cy="108" r="9" fill="#293B75" />
                <circle cx="638" cy="136" r="9" fill="#293B75" />
                <circle cx="638" cy="164" r="9" fill="#C4ABE4" />
              </g>

              {/* INTERACTIVE USER DRAWN SHAPES */}
              {isDrawMode && (
                <g>
                  {shapes.map((s) => {
                    const hasIssue = flaggedIds.has(s.id);
                    const strokeColor = hasIssue ? "#FBBF24" : "#34D399";
                    const fillColor = hasIssue
                      ? "rgba(251, 191, 36, 0.14)"
                      : "rgba(52, 211, 153, 0.12)";
                    if (s.kind === "box") {
                      return (
                        <g key={s.id}>
                          <rect
                            x={s.x}
                            y={s.y}
                            width={s.w}
                            height={s.h}
                            fill={fillColor}
                            stroke={strokeColor}
                            strokeWidth="2.2"
                            strokeDasharray={hasIssue ? "6 4" : undefined}
                          />
                          <rect
                            x={s.x}
                            y={Math.max(0, s.y - 18)}
                            width={Math.max(88, s.category.length * 8 + 40)}
                            height={18}
                            fill={strokeColor}
                          />
                          <text
                            x={s.x + 5}
                            y={Math.max(13, s.y - 5)}
                            fontSize="10.5"
                            fill="#030108"
                            fontFamily="monospace"
                            fontWeight="bold"
                          >
                            {s.category} · {s.id}
                          </text>
                        </g>
                      );
                    }
                    const ptStr = s.points.map((p) => `${p[0]},${p[1]}`).join(" ");
                    const b = polygonBounds(s.points);
                    return (
                      <g key={s.id}>
                        <polygon
                          points={ptStr}
                          fill={fillColor}
                          stroke={strokeColor}
                          strokeWidth="2.2"
                        />
                        {s.points.map(([px, py], idx) => (
                          <circle key={idx} cx={px} cy={py} r="3.5" fill={strokeColor} />
                        ))}
                        <text
                          x={b.x + 4}
                          y={Math.max(14, b.y - 6)}
                          fontSize="10.5"
                          fill={strokeColor}
                          fontFamily="monospace"
                          fontWeight="bold"
                        >
                          {s.category} (poly)
                        </text>
                      </g>
                    );
                  })}

                  {/* Active Drag Preview */}
                  {previewRect && (
                    <rect
                      x={previewRect.x}
                      y={previewRect.y}
                      width={previewRect.w}
                      height={previewRect.h}
                      fill="rgba(196,171,228,0.18)"
                      stroke="#EDE5FA"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                  )}

                  {/* Active Polygon Draft */}
                  {polyDraft.length > 0 && (
                    <g>
                      <polyline
                        points={polyDraft.map((p) => `${p[0]},${p[1]}`).join(" ")}
                        fill="none"
                        stroke="#EDE5FA"
                        strokeWidth="2"
                        strokeDasharray="5 4"
                      />
                      {polyDraft.map(([px, py], idx) => (
                        <circle
                          key={idx}
                          cx={px}
                          cy={py}
                          r={idx === 0 ? 5.5 : 4}
                          fill={idx === 0 ? "#34D399" : "#EDE5FA"}
                        />
                      ))}
                    </g>
                  )}

                  {/* Live QA Status Banner inside canvas */}
                  <rect
                    x="14"
                    y="14"
                    width="320"
                    height="30"
                    rx="6"
                    fill="rgba(3,1,8,0.9)"
                    stroke={qaFlags.length === 0 ? "#34D399" : "#FBBF24"}
                  />
                  <text
                    x="26"
                    y="33"
                    fontSize="11.5"
                    fill={qaFlags.length === 0 ? "#6EE7B7" : "#FDE68A"}
                    fontFamily="sans-serif"
                    fontWeight="600"
                  >
                    {qaFlags.length === 0
                      ? `All ${shapes.length} labels look good`
                      : `${qaFlags.length} label issue${qaFlags.length > 1 ? "s" : ""} to adjust`}
                  </text>
                </g>
              )}

              {/* REFERENCE OVERLAYS */}
              {showSeg && (
                <g>
                  <path
                    d="M125 320 L155 245 L285 240 L345 275 L395 285 L395 352 L120 352 Z"
                    fill="rgba(139,92,246,0.38)"
                    stroke="#EDE5FA"
                    strokeWidth="2"
                  />
                  <path
                    d="M500 198 L540 198 L550 298 L534 366 L490 366 Z"
                    fill="rgba(201,219,255,0.34)"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  <rect
                    x="616"
                    y="82"
                    width="44"
                    height="110"
                    rx="6"
                    fill="rgba(196,171,228,0.34)"
                    stroke="#C4ABE4"
                    strokeWidth="2"
                  />
                </g>
              )}

              {showBoxes && (
                <g>
                  <rect x="118" y="236" width="282" height="132" fill="rgba(139,92,246,0.08)" stroke="#C4ABE4" strokeWidth="2" />
                  <rect x="118" y="216" width="150" height="20" fill="#C4ABE4" />
                  <text x="124" y="230" fontSize="11" fill="#030108" fontFamily="monospace" fontWeight="bold">
                    vehicle #01
                  </text>
                  <rect x="488" y="194" width="64" height="176" fill="rgba(201,219,255,0.08)" stroke="#EDE5FA" strokeWidth="2" />
                  <rect x="488" y="174" width="108" height="20" fill="#EDE5FA" />
                  <text x="494" y="188" fontSize="11" fill="#030108" fontFamily="monospace" fontWeight="bold">
                    pedestrian #02
                  </text>
                  <rect x="614" y="80" width="48" height="114" fill="rgba(139,92,246,0.08)" stroke="#8B5CF6" strokeWidth="2" />
                  <rect x="614" y="60" width="98" height="20" fill="#8B5CF6" />
                  <text x="620" y="74" fontSize="11" fill="#030108" fontFamily="monospace" fontWeight="bold">
                    signal #03
                  </text>
                </g>
              )}

              {showKeypoints && (
                <g>
                  <line x1="520" y1="212" x2="520" y2="292" stroke="#EDE5FA" strokeWidth="2" />
                  <line x1="498" y1="242" x2="542" y2="242" stroke="#EDE5FA" strokeWidth="2" />
                  <line x1="520" y1="292" x2="500" y2="360" stroke="#EDE5FA" strokeWidth="2" />
                  <line x1="520" y1="292" x2="524" y2="360" stroke="#EDE5FA" strokeWidth="2" />
                  {[
                    [520, 212],
                    [520, 242],
                    [498, 242],
                    [542, 242],
                    [520, 292],
                    [500, 360],
                    [524, 360],
                  ].map(([cx, cy], idx) => (
                    <circle key={idx} cx={cx} cy={cy} r="4.5" fill="#FFFFFF" stroke="#8B5CF6" strokeWidth="2" />
                  ))}
                  <rect x="231" y="299" width="54" height="24" fill="rgba(196,171,228,0.22)" stroke="#FFFFFF" strokeWidth="1.5" />
                  <rect x="231" y="279" width="96" height="18" fill="#FFFFFF" />
                  <text x="236" y="292" fontSize="10" fill="#030108" fontFamily="monospace" fontWeight="bold">
                    OCR: NG-402
                  </text>
                </g>
              )}

              {showQa && (
                <g>
                  <rect x="16" y="16" width="248" height="32" rx="6" fill="rgba(3,1,8,0.88)" stroke="#C4ABE4" />
                  <text x="28" y="36" fontSize="11" fill="#EDE5FA" fontFamily="monospace">
                    QA AUDIT: 0 SCHEMA ERRORS · TIGHT MARGINS
                  </text>
                </g>
              )}
            </svg>
          </div>
          <p className="mt-3 flex items-center gap-2 text-[13px] text-[#A89DC2]">
            <Eye className="h-4 w-4 text-[#C4ABE4]" />
            {LAYERS.find((l) => l.id === mode)?.desc}
          </p>
        </div>

        {/* Live QA Validator + Structured Output Panel */}
        <div className="flex flex-col justify-between gap-4 rounded-xl border border-[rgba(196,171,228,0.13)] bg-[#090517] p-4 sm:p-5 lg:col-span-5">
          {isDrawMode && (
            <div className="rounded-xl border border-[rgba(196,171,228,0.14)] bg-[#030108] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-xs font-semibold text-[#FFFFFF]">
                  <ShieldCheck className="h-4 w-4 text-[#C4ABE4]" />
                  Quality Check ({shapes.length} shapes)
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-medium ${
                    qaFlags.length === 0
                      ? "bg-emerald-950/60 text-emerald-300"
                      : "bg-amber-950/60 text-amber-200"
                  }`}
                >
                  {qaFlags.length === 0 ? "Looks good" : `${qaFlags.length} to fix`}
                </span>
              </div>

              <div className="mt-3 max-h-36 space-y-2 overflow-y-auto">
                {qaFlags.length === 0 ? (
                  <div className="flex items-center gap-2 rounded-lg border border-emerald-400/20 bg-emerald-950/20 px-3 py-2 text-xs text-emerald-200">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    All drawn shapes pass tight-margin, class, and IoU checks.
                  </div>
                ) : (
                  qaFlags.map((flag, i) => (
                    <div
                      key={`${flag.shapeId}-${flag.code}-${i}`}
                      className="flex items-start justify-between gap-2 rounded-lg border border-amber-400/25 bg-amber-950/20 px-3 py-2 text-[11.5px] text-amber-100"
                    >
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
                        <span>
                          <strong className="font-mono text-[10.5px] text-amber-300">
                            {flag.code}
                          </strong>{" "}
                          — {flag.message}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setShapes((prev) => prev.filter((s) => s.id !== flag.shapeId))
                        }
                        title="Remove flagged annotation"
                        className="shrink-0 text-[10.5px] font-medium text-amber-300 underline hover:text-white"
                      >
                        Drop
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#FFFFFF]">
                <Layers className="h-4 w-4 text-[#C4ABE4]" />
                Saved Output
              </div>
              <div className="flex rounded-lg border border-[rgba(196,171,228,0.14)] bg-[#120A27] p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setFormat("coco")}
                  className={`rounded-md px-2.5 py-1 font-mono ${
                    format === "coco" ? "bg-[#8B5CF6] text-[#030108] font-semibold" : "text-[#A89DC2]"
                  }`}
                >
                  COCO JSON
                </button>
                <button
                  type="button"
                  onClick={() => setFormat("yolo")}
                  className={`rounded-md px-2.5 py-1 font-mono ${
                    format === "yolo" ? "bg-[#8B5CF6] text-[#030108] font-semibold" : "text-[#A89DC2]"
                  }`}
                >
                  YOLO TXT
                </button>
              </div>
            </div>

            <pre className="mt-3 max-h-52 overflow-auto rounded-lg border border-[rgba(196,171,228,0.1)] bg-[#030108] p-3.5 font-mono text-[11px] leading-relaxed text-[#EDE5FA]">
              {format === "coco" ? JSON.stringify(cocoOutput, null, 2) : yoloOutput}
            </pre>
          </div>

          <div className="space-y-1.5 border-t border-[rgba(196,171,228,0.1)] pt-3 text-[12px] text-[#A89DC2]">
            <div className="flex items-center gap-2">
              <Scan className="h-3.5 w-3.5 text-[#8B5CF6]" />
              <span>Checks margin padding, duplicate IoU, polygon closure &amp; missing labels</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
