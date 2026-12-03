import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const RESOURCES: Record<string, string> = {
  "annotation-qa-checklist": "/resources/neuragen-annotation-qa-checklist.md",
  "game-audio-spec-template": "/resources/neuragen-game-audio-spec-template.md",
};

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      email?: string;
      resourceId?: string;
    };
    const email = (body.email ?? "").trim();
    const resourceId = (body.resourceId ?? "").trim();

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address to download." },
        { status: 400 }
      );
    }

    const downloadUrl = RESOURCES[resourceId];
    if (!downloadUrl) {
      return NextResponse.json(
        { error: "Requested resource was not found." },
        { status: 400 }
      );
    }

    const record = {
      id: `res_${Date.now()}`,
      submittedAt: new Date().toISOString(),
      email,
      resourceId,
      type: "resource_download",
    };

    if (process.env.CONTACT_WEBHOOK_URL) {
      await fetch(process.env.CONTACT_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      }).catch(() => undefined);
    }

    try {
      const dir = path.join(process.cwd(), ".neuragen-inquiries");
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(
        path.join(dir, `${record.id}.json`),
        JSON.stringify(record, null, 2),
        "utf-8"
      );
    } catch {
      // Skip local log on read-only serverless environments
    }

    return NextResponse.json({ ok: true, downloadUrl }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Unable to process download request right now." },
      { status: 500 }
    );
  }
}
