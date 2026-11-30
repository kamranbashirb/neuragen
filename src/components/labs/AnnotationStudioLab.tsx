"use client";

import React, { useState } from "react";
import { CheckCircle2, Eye, Layers, Scan, ShieldCheck } from "lucide-react";

type LayerMode = "raw" | "boxes" | "segmentation" | "keypoints" | "qa";

const LAYERS: { id: LayerMode; label: string; desc: string }[] = [
  { id: "raw", label: "Raw Input", desc: "Unlabeled source frame prior to taxonomy processing." },
  { id: "boxes", label: "Bounding Boxes", desc: "Tight 2D spatial localization with class & occlusion metadata." },
  { id: "segmentation", label: "Polygon Segmentation", desc: "Pixel-contour regions separating objects from background." },
  { id: "keypoints", label: "Keypoints & OCR", desc: "Landmark vertices and structured optical text region extraction." },
  { id: "qa", label: "QA Validation", desc: "Schema integrity, tight-margin check, and coordinate audit." },
];

const SAMPLE_COCO = {
  image: { id: 1042, width: 1280, height: 720, split: "validation" },
  annotations: [
    { id: 1, category: "autonomous_vehicle", bbox: [118, 220, 290, 142], occluded: false },
    { id: 2, category: "pedestrian", bbox: [485, 195, 76, 178], occluded: false },
    { id: 3, category: "traffic_signal", bbox: [615, 78, 54, 118], state: "active" },
    { id: 4, category: "plate_ocr", text: "NG-402", confidence_check: "verified" },
  ],
};

export function AnnotationStudioLab() {
  const [mode, setMode] = useState<LayerMode>("boxes");
  const [format, setFormat] = useState<"coco" | "yolo">("coco");

  const showBoxes = mode === "boxes" || mode === "qa";
  const showSeg = mode === "segmentation";
  const showKeypoints = mode === "keypoints";
  const showQa = mode === "qa";

  return (
    <div className="glass-surface overflow-hidden rounded-2xl p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(155,180,255,0.12)] pb-5">
        <div>
          <span className="font-mono-tech text-[11px] text-[#91AFFF]">
            INTERACTIVE DATA ANNOTATION DEMONSTRATION
          </span>
          <h3 className="mt-1 font-display text-xl font-semibold text-[#F5F7FF]">
            From Raw Frame to Structured Ground Truth
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {LAYERS.map((layer) => (
            <button
              key={layer.id}
              type="button"
              onClick={() => setMode(layer.id)}
              className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition ${
                mode === layer.id
                  ? "border border-[#91AFFF]/50 bg-[#7196FF]/25 text-[#F5F7FF]"
                  : "border border-[rgba(155,180,255,0.14)] bg-[#080E24] text-[#A0AAC1] hover:text-[#F5F7FF]"
              }`}
            >
              {layer.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Visual Canvas */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-xl border border-[rgba(155,180,255,0.18)] bg-[#040819]">
            <svg
              viewBox="0 0 800 440"
              className="block h-auto w-full"
              role="img"
              aria-label="Interactive computer vision annotation demonstration canvas"
            >
              <defs>
                <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#091334" />
                  <stop offset="100%" stopColor="#05091C" />
                </linearGradient>
                <linearGradient id="roadGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0D1633" />
                  <stop offset="100%" stopColor="#070C20" />
                </linearGradient>
              </defs>

              {/* Scene background */}
              <rect width="800" height="270" fill="url(#skyGrad)" />
              <rect y="270" width="800" height="170" fill="url(#roadGrad)" />
              {/* Subtle city silhouettes */}
              <rect x="40" y="130" width="90" height="140" fill="#0B132E" />
              <rect x="150" y="95" width="110" height="175" fill="#0E183A" />
              <rect x="300" y="140" width="80" height="130" fill="#0B132E" />
              <rect x="520" y="110" width="120" height="160" fill="#0E183A" />
              <rect x="665" y="135" width="95" height="135" fill="#0B132E" />
              {/* Horizon line & lane */}
              <line x1="0" y1="270" x2="800" y2="270" stroke="rgba(145,175,255,0.22)" />
              <line x1="80" y1="435" x2="360" y2="270" stroke="rgba(145,175,255,0.25)" strokeDasharray="10 8" strokeWidth="2" />
              <line x1="720" y1="435" x2="440" y2="270" stroke="rgba(145,175,255,0.25)" strokeDasharray="10 8" strokeWidth="2" />

              {/* Subject 1: Autonomous Vehicle */}
              <g>
                <path
                  d="M125 320 L155 245 L285 240 L345 275 L395 285 L395 342 L120 342 Z"
                  fill="#192858"
                  stroke="#39529E"
                  strokeWidth="1.5"
                />
                <path d="M168 253 L278 249 L325 276 L158 278 Z" fill="#0A122C" />
                <circle cx="178" cy="342" r="24" fill="#070C1D" stroke="#69748E" strokeWidth="4" />
                <circle cx="342" cy="342" r="24" fill="#070C1D" stroke="#69748E" strokeWidth="4" />
                <rect x="235" y="303" width="46" height="16" rx="2" fill="#C9DBFF" fillOpacity="0.85" />
                <text x="241" y="314" fontSize="9" fill="#05091C" fontFamily="monospace" fontWeight="bold">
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
                <circle cx="638" cy="164" r="9" fill="#91AFFF" />
              </g>

              {/* OVERLAY: Polygon Segmentation */}
              {showSeg && (
                <g>
                  <path
                    d="M125 320 L155 245 L285 240 L345 275 L395 285 L395 352 L120 352 Z"
                    fill="rgba(113,150,255,0.38)"
                    stroke="#C9DBFF"
                    strokeWidth="2"
                  />
                  <path
                    d="M500 198 L540 198 L550 298 L534 366 L490 366 Z"
                    fill="rgba(201,219,255,0.34)"
                    stroke="#F5F7FF"
                    strokeWidth="2"
                  />
                  <rect
                    x="616"
                    y="82"
                    width="44"
                    height="110"
                    rx="6"
                    fill="rgba(145,175,255,0.34)"
                    stroke="#91AFFF"
                    strokeWidth="2"
                  />
                  <path
                    d="M80 435 L360 270 L440 270 L720 435 Z"
                    fill="rgba(113,150,255,0.14)"
                    stroke="rgba(145,175,255,0.55)"
                    strokeDasharray="6 4"
                  />
                </g>
              )}

              {/* OVERLAY: Bounding Boxes */}
              {showBoxes && (
                <g>
                  <rect x="118" y="236" width="282" height="132" fill="rgba(113,150,255,0.08)" stroke="#91AFFF" strokeWidth="2" />
                  <rect x="118" y="216" width="150" height="20" fill="#91AFFF" />
                  <text x="124" y="230" fontSize="11" fill="#05091C" fontFamily="monospace" fontWeight="bold">
                    vehicle #01
                  </text>

                  <rect x="488" y="194" width="64" height="176" fill="rgba(201,219,255,0.08)" stroke="#C9DBFF" strokeWidth="2" />
                  <rect x="488" y="174" width="108" height="20" fill="#C9DBFF" />
                  <text x="494" y="188" fontSize="11" fill="#05091C" fontFamily="monospace" fontWeight="bold">
                    pedestrian #02
                  </text>

                  <rect x="614" y="80" width="48" height="114" fill="rgba(113,150,255,0.08)" stroke="#7196FF" strokeWidth="2" />
                  <rect x="614" y="60" width="98" height="20" fill="#7196FF" />
                  <text x="620" y="74" fontSize="11" fill="#05091C" fontFamily="monospace" fontWeight="bold">
                    signal #03
                  </text>
                </g>
              )}

              {/* OVERLAY: Keypoints & OCR */}
              {showKeypoints && (
                <g>
                  {/* Pedestrian skeleton keypoints */}
                  <line x1="520" y1="212" x2="520" y2="292" stroke="#C9DBFF" strokeWidth="2" />
                  <line x1="498" y1="242" x2="542" y2="242" stroke="#C9DBFF" strokeWidth="2" />
                  <line x1="520" y1="292" x2="500" y2="360" stroke="#C9DBFF" strokeWidth="2" />
                  <line x1="520" y1="292" x2="524" y2="360" stroke="#C9DBFF" strokeWidth="2" />
                  {[
                    [520, 212],
                    [520, 242],
                    [498, 242],
                    [542, 242],
                    [520, 292],
                    [500, 360],
                    [524, 360],
                  ].map(([cx, cy], idx) => (
                    <circle key={idx} cx={cx} cy={cy} r="4.5" fill="#F5F7FF" stroke="#7196FF" strokeWidth="2" />
                  ))}
                  {/* OCR region */}
                  <rect x="231" y="299" width="54" height="24" fill="rgba(145,175,255,0.22)" stroke="#F5F7FF" strokeWidth="1.5" />
                  <rect x="231" y="279" width="96" height="18" fill="#F5F7FF" />
                  <text x="236" y="292" fontSize="10" fill="#05091C" fontFamily="monospace" fontWeight="bold">
                    OCR: NG-402
                  </text>
                </g>
              )}

              {/* OVERLAY: QA Indicators */}
              {showQa && (
                <g>
                  <rect x="16" y="16" width="248" height="32" rx="6" fill="rgba(5,9,28,0.88)" stroke="#91AFFF" />
                  <text x="28" y="36" fontSize="11" fill="#C9DBFF" fontFamily="monospace">
                    QA AUDIT: 0 SCHEMA ERRORS · TIGHT MARGINS
                  </text>
                </g>
              )}
            </svg>
          </div>
          <p className="mt-3 flex items-center gap-2 text-[13px] text-[#A0AAC1]">
            <Eye className="h-4 w-4 text-[#91AFFF]" />
            {LAYERS.find((l) => l.id === mode)?.desc}
          </p>
        </div>

        {/* Structured Output & QA Panel */}
        <div className="flex flex-col justify-between rounded-xl border border-[rgba(155,180,255,0.13)] bg-[#070C20] p-4 sm:p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#F5F7FF]">
                <Layers className="h-4 w-4 text-[#91AFFF]" />
                Structured Output Preview
              </div>
              <div className="flex rounded-lg border border-[rgba(155,180,255,0.14)] bg-[#0D1530] p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setFormat("coco")}
                  className={`rounded-md px-2.5 py-1 font-mono ${
                    format === "coco" ? "bg-[#7196FF] text-[#05091C] font-semibold" : "text-[#A0AAC1]"
                  }`}
                >
                  COCO JSON
                </button>
                <button
                  type="button"
                  onClick={() => setFormat("yolo")}
                  className={`rounded-md px-2.5 py-1 font-mono ${
                    format === "yolo" ? "bg-[#7196FF] text-[#05091C] font-semibold" : "text-[#A0AAC1]"
                  }`}
                >
                  YOLO TXT
                </button>
              </div>
            </div>

            <pre className="mt-4 max-h-60 overflow-auto rounded-lg border border-[rgba(155,180,255,0.1)] bg-[#05091C] p-3.5 font-mono text-[11.5px] leading-relaxed text-[#C9DBFF]">
              {format === "coco"
                ? JSON.stringify(
                    {
                      active_layer: mode,
                      ...SAMPLE_COCO,
                    },
                    null,
                    2
                  )
                : `# YOLO normalized coordinates (${mode})\n0 0.3237 0.6863 0.3525 0.3000 # vehicle\n1 0.6500 0.6409 0.0800 0.4000 # pedestrian\n2 0.7975 0.3113 0.0600 0.2590 # signal`}
            </pre>
          </div>

          <div className="mt-5 space-y-2 border-t border-[rgba(155,180,255,0.1)] pt-4 text-[12.5px] text-[#A0AAC1]">
            <div className="flex items-center gap-2 text-[#F5F7FF]">
              <ShieldCheck className="h-4 w-4 text-[#91AFFF]" />
              <span>Calibration & Quality Workflow</span>
            </div>
            <div className="flex items-center gap-2">
              <Scan className="h-3.5 w-3.5 text-[#7196FF]" />
              <span>Pilot sample calibrated prior to full dataset annotation</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#7196FF]" />
              <span>Zero fabricated throughput or accuracy numbers displayed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
