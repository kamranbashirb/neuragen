import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const ALLOWED_SERVICES = new Set([
  "AI Development",
  "AI Automation",
  "AI Integration",
  "AI Agents",
  "AI Training",
  "AI Consulting",
  "Data Annotation",
  "Data Labeling",
  "Data Curation",
  "Computer Vision",
  "Web Development",
  "SaaS Development",
  "Custom Software",
  "UI/UX Design",
  "Business Intelligence",
  "Data Analytics",
  "Dashboard Development",
  "Game Audio",
  "UI/UX Sound Design",
  "Audio Implementation",
  "Sonic Branding",
  "Other",
]);

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    // Honeypot & timing spam protection
    const honeypot = String(formData.get("company_fax") ?? "").trim();
    const formLoadedAt = Number(formData.get("form_loaded_at") ?? "0");
    if (honeypot.length > 0) {
      return NextResponse.json(
        { error: "Automated submission rejected." },
        { status: 400 }
      );
    }
    if (formLoadedAt > 0 && Date.now() - formLoadedAt < 1800) {
      return NextResponse.json(
        { error: "Please take a moment before submitting the form." },
        { status: 429 }
      );
    }

    const fullName = String(formData.get("fullName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const company = String(formData.get("company") ?? "").trim();
    const website = String(formData.get("website") ?? "").trim();
    const country = String(formData.get("country") ?? "").trim();
    const serviceCategory = String(formData.get("serviceCategory") ?? "").trim();
    const budget = String(formData.get("budget") ?? "").trim();
    const timeline = String(formData.get("timeline") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim();
    const attachment = formData.get("attachment");

    if (fullName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }
    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid business email address." },
        { status: 400 }
      );
    }
    if (!ALLOWED_SERVICES.has(serviceCategory)) {
      return NextResponse.json(
        { error: "Please select a valid service category." },
        { status: 400 }
      );
    }
    if (description.length < 15) {
      return NextResponse.json(
        { error: "Please provide at least 15 characters describing your project." },
        { status: 400 }
      );
    }

    let attachmentMeta: { name: string; size: number; type: string } | null = null;
    if (attachment instanceof File && attachment.size > 0) {
      if (attachment.size > 5 * 1024 * 1024) {
        return NextResponse.json(
          { error: "Attachment exceeds the 5 MB file limit." },
          { status: 400 }
        );
      }
      attachmentMeta = {
        name: attachment.name,
        size: attachment.size,
        type: attachment.type || "application/octet-stream",
      };
    }

    const record = {
      id: `inq_${Date.now()}`,
      submittedAt: new Date().toISOString(),
      fullName,
      email,
      company,
      website,
      country,
      serviceCategory,
      budget,
      timeline,
      description,
      attachment: attachmentMeta,
    };

    const deliveredChannels: string[] = [];

    // 1. Optional Resend email delivery if configured
    if (process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL) {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "NeuraGen <onboarding@resend.dev>",
          to: [process.env.CONTACT_TO_EMAIL],
          reply_to: email,
          subject: `[NeuraGen Inquiry] ${serviceCategory} — ${fullName}`,
          text: JSON.stringify(record, null, 2),
        }),
      });
      if (emailRes.ok) deliveredChannels.push("email");
    }

    // 2. Optional CRM / Slack / Webhook dispatch if configured
    if (process.env.CONTACT_WEBHOOK_URL) {
      const hookRes = await fetch(process.env.CONTACT_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      if (hookRes.ok) deliveredChannels.push("webhook");
    }

    // 3. Optional Supabase persistence if configured
    if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const sbRes = await fetch(
        `${process.env.SUPABASE_URL}/rest/v1/inquiries`,
        {
          method: "POST",
          headers: {
            apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
            Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
            "Content-Type": "application/json",
            Prefer: "return=minimal",
          },
          body: JSON.stringify({
            full_name: fullName,
            email,
            company,
            website,
            country,
            service_category: serviceCategory,
            budget,
            timeline,
            description,
            attachment_name: attachmentMeta?.name ?? null,
          }),
        }
      );
      if (sbRes.ok) deliveredChannels.push("supabase");
    }

    // 4. Local filesystem audit log for development / self-hosted instances
    try {
      const dir = path.join(process.cwd(), ".neuragen-inquiries");
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(
        path.join(dir, `${record.id}.json`),
        JSON.stringify(record, null, 2),
        "utf-8"
      );
      deliveredChannels.push("local-store");
    } catch {
      // Read-only serverless filesystems skip local file logging gracefully
    }

    return NextResponse.json(
      {
        ok: true,
        inquiryId: record.id,
        channels: deliveredChannels,
        message:
          "Thank you. Your project inquiry has been received and logged cleanly.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process inquiry right now. Please email us directly." },
      { status: 500 }
    );
  }
}
