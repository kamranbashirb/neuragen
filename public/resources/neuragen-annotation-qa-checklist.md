# NeuraGen — Computer Vision Annotation QA Checklist

Use this checklist before locking any training, validation, or benchmark dataset split.

## 1. Taxonomy & Calibration Pilot (Pre-Batch)
- [ ] Run a 200–500 frame calibration batch before scaling to full volume.
- [ ] Document explicit occlusion rules (e.g., >40% occluded vs. partial truncation at frame edge).
- [ ] Define minimum pixel dimensions for valid targets (typically >= 18×18 px).
- [ ] Resolve ambiguous boundary cases (e.g., overlapping pedestrians, reflections, shadows).

## 2. Spatial Geometry & Tight Margins
- [ ] Bounding boxes hug visible target pixels with <= 4 px excess padding.
- [ ] Polygon segmentation vertices follow irregular contours without cutting corners.
- [ ] No self-intersecting polygons or unclosed paths.
- [ ] All coordinates fall strictly within `[0, imageWidth]` and `[0, imageHeight]`.

## 3. Class & Attribute Integrity
- [ ] Zero `unassigned`, `null`, or misspelled category IDs.
- [ ] Occlusion, truncation, and state attributes (e.g., traffic light color) match visual truth.
- [ ] OCR transcriptions preserve exact case, hyphens, and leading zeros.

## 4. Automated Programmatic Checks
- [ ] Check for duplicate IoU > 0.75 on identical class labels in the same frame.
- [ ] Flag degenerate zero-area or micro-boxes (`width < 18px` or `height < 18px`).
- [ ] Verify COCO JSON / YOLO TXT manifest parity against source image filenames and EXIF dimensions.
- [ ] Deduplicate near-identical frames across `train`, `val`, and `test` splits to prevent data leakage.

---
Prepared by NeuraGen (https://neuragen.in) · hello@neuragen.in
