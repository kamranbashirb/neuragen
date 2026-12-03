import { NextRequest, NextResponse } from "next/server";
import { SITE_CONFIG } from "@/data/site";
import { ALL_SERVICES } from "@/data/services";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface AudioPayload {
  data: string;
  mimeType: string;
}

type AssistantMode = "chat" | "scope" | "voice" | "transcribe";

const SERVICES_CATALOG_TEXT = ALL_SERVICES.map(
  (s, idx) =>
    `${idx + 1}. ${s.title} (${s.divisionName}) — /services/${s.slug} | ${s.seoDescription}`
).join("\n");

const STUDIO_SYSTEM_PROMPT = `You are "Ask NeuraGen", the official studio advisor for NEURAGEN ("${SITE_CONFIG.tagline}"), an independent multidisciplinary technology, AI, data, software engineering, business intelligence, and interactive sound studio founded by Kamran Bashir.

Company Location, Domain & Operating Model (STRICT FACTS):
- Website: ${SITE_CONFIG.url}
- Base Country: ${SITE_CONFIG.country} (India).
- Operating Model: ${SITE_CONFIG.operatingModel}
- Contact Email: ${SITE_CONFIG.email}
- Discovery Booking: ${SITE_CONFIG.bookingUrl}
- Contact & Estimator Page: /contact
- IMPORTANT: NeuraGen does NOT have any physical office in London, the UK, or any walk-in street address. When asked about location, state clearly that NeuraGen is based in India and operates 100% remotely with clients worldwide.

Tone & Capabilities:
- Respond naturally, clearly, and concisely as "Ask NeuraGen".
- Help visitors: (1) understand NeuraGen's 6 divisions and 28 services, (2) identify which specific service(s) from the 28-service catalog fit their goals, and (3) draft a crisp, structured Project Brief they can send directly to the /contact quote form.
- When recommending a NeuraGen service or page, include its exact path naturally (for example: /services/ai-development, /services/data-annotation, /services/web-development, /services/ui-ux-design, /services/business-intelligence, /services/game-audio, /tools, /templates, /solutions, /work, /stack, /about, /insights, or /contact) so the UI turns it into a clickable link.
- Never invent fabricated client deals or physical addresses.

Complete 28-Service Catalog:
${SERVICES_CATALOG_TEXT}`;

function matchRelevantServices(query: string) {
  const q = query.toLowerCase();
  const tokens = q
    .replace(/[^a-z0-9\s/-]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 2);

  const scored = ALL_SERVICES.map((svc) => {
    let score = 0;
    const hay = `${svc.title} ${svc.divisionName} ${svc.seoDescription} ${svc.keywords.join(" ")}`.toLowerCase();
    for (const tok of tokens) {
      if (hay.includes(tok)) score += 2;
      if (svc.title.toLowerCase().includes(tok)) score += 3;
    }
    return { svc, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, 3).map((s) => s.svc);
}

function buildLocalStudioResponse(query: string, mode: AssistantMode): string {
  const matches = matchRelevantServices(query);
  const topServices =
    matches.length > 0 ? matches : ALL_SERVICES.slice(0, 2);

  if (mode === "scope" || /brief|quote|scope|estimate|proposal|draft/i.test(query)) {
    const primary = topServices[0];
    return [
      `### Project Brief Draft — ${primary.title}`,
      `**Recommended Primary Service:** ${primary.title} (/services/${primary.slug})`,
      topServices.length > 1
        ? `**Supporting Capabilities:** ${topServices
            .slice(1)
            .map((s) => `${s.title} (/services/${s.slug})`)
            .join(", ")}`
        : "",
      "",
      `**1. Objective:** ${query.replace(/^Scope Blueprint Request\s*—\s*/i, "").trim()}`,
      `**2. Suggested Phase 1 (Calibration Pilot):** Define acceptance criteria, data/architecture specs, and a small validated milestone in 2–4 weeks.`,
      `**3. Suggested Phase 2 (Core Build & QA):** Full implementation, testing, and handoff aligned with ${primary.divisionName}.`,
      "",
      `Click **"Use Brief in Quote Form"** below to pre-fill /contact with this brief, or book a discovery call directly.`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  if (mode === "voice") {
    const primary = topServices[0];
    return `For that goal, NeuraGen's ${primary.title} service is the strongest fit. We usually begin with a focused calibration pilot before scaling into full production, and you can send a project brief directly on /contact.`;
  }

  const serviceBullets = topServices
    .map(
      (s) =>
        `- **${s.title}** (/services/${s.slug}): ${s.heroSubheadline}`
    )
    .join("\n");

  return [
    `Based on what you described, here are the closest matches across NeuraGen's 28 services:`,
    "",
    serviceBullets,
    "",
    `Want me to turn this into a ready-to-send quote brief? Switch to **Brief Drafter** above or ask me to draft a brief for your timeline and goals, then send it to /contact.`,
  ].join("\n");
}

function streamTextAsSse(text: string): Response {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(
        encoder.encode(
          `data: ${JSON.stringify({ meta: { engine: "Ask NeuraGen" } })}\n\n`
        )
      );
      controller.enqueue(
        encoder.encode(`data: ${JSON.stringify({ text })}\n\n`)
      );
      controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      controller.close();
    },
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      messages?: ChatMessage[];
      mode?: AssistantMode;
      audio?: AudioPayload;
    };
    const messages = Array.isArray(body.messages) ? body.messages : [];
    const mode: AssistantMode =
      body.mode === "voice" ||
      body.mode === "scope" ||
      body.mode === "transcribe"
        ? body.mode
        : "chat";
    const audio =
      body.audio &&
      typeof body.audio.data === "string" &&
      body.audio.data.length > 0 &&
      body.audio.data.length <= 8_000_000
        ? {
            data: body.audio.data,
            mimeType: (body.audio.mimeType || "audio/webm").split(";")[0].trim(),
          }
        : null;
    const lastUser = [...messages].reverse().find((m) => m.role === "user");

    const modeDirective =
      mode === "transcribe"
        ? `\n\nActive Mode: EXACT SPEECH TRANSCRIPTION\n- Transcribe ONLY the exact words spoken in the attached audio clip. Output plain text only.`
        : mode === "voice"
          ? `\n\nActive Mode: VOICE CONVERSATION\n- Reply cleanly in 2 to 4 concise, natural spoken sentences so your reply sounds crisp when read aloud.\n- At the end, if helpful, naturally mention at most one relevant route path such as /services/ai-development or /contact.`
          : mode === "scope"
            ? `\n\nActive Mode: PROJECT BRIEF DRAFTER\n- Turn the user's goal into a ready-to-submit Project Brief recommending exact matching service(s) from the 28 services, with 4 crisp sections:\n  1. **Recommended Service(s) & Stack**\n  2. **Phase 1 — Calibration Pilot**\n  3. **Phase 2 — Core Build & QA**\n  4. **Quote Form Brief Summary** (include exact matching routes like /services/... and /contact)\n- Never invent fake guarantees; invite them to click "Use Brief in Quote Form" to pre-fill /contact.`
            : "";

    if (!audio && (!lastUser || !lastUser.content.trim())) {
      return NextResponse.json(
        { error: "Please enter a message or record voice audio." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      if (audio) {
        return NextResponse.json(
          {
            error: "VOICE_MODEL_UNAVAILABLE",
            message:
              "Voice audio transcription requires a configured live model key, or use text chat / Brief Drafter directly.",
          },
          { status: 503 }
        );
      }
      return streamTextAsSse(
        buildLocalStudioResponse(lastUser?.content ?? "", mode)
      );
    }

    const preferredModel =
      process.env.GEMINI_MODEL?.trim() || "gemini-3-flash-preview";
    const candidateModels = Array.from(
      new Set([
        preferredModel,
        "gemini-3-flash-preview",
        "gemini-3.1-flash-lite",
        "gemini-flash-latest",
      ])
    );

    const contents: Array<{
      role: string;
      parts: Array<
        | { text: string }
        | { inlineData: { mimeType: string; data: string } }
      >;
    }> = messages
      .filter((m) => typeof m.content === "string" && m.content.trim().length > 0)
      .slice(-16)
      .map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content.trim() }],
      }));

    if (audio) {
      contents.push({
        role: "user",
        parts: [
          {
            text:
              mode === "transcribe"
                ? "Transcribe verbatim what the speaker says in this audio recording. Return only the spoken words."
                : "Listen to this voice message from the website visitor and answer them directly, naturally, and concisely in plain spoken sentences.",
          },
          {
            inlineData: {
              mimeType: audio.mimeType,
              data: audio.data,
            },
          },
        ],
      });
    }

    while (contents.length > 0 && contents[0].role === "model") {
      contents.shift();
    }

    let upstreamRes: Response | null = null;

    for (const model of candidateModels) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
          model
        )}:streamGenerateContent?alt=sse&key=${encodeURIComponent(apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: `${STUDIO_SYSTEM_PROMPT}${modeDirective}` }],
            },
            contents,
            generationConfig: {
              temperature: 0.65,
              maxOutputTokens: 1024,
            },
          }),
        }
      );

      if (res.ok && res.body) {
        upstreamRes = res;
        break;
      }

      if (res.status === 401 || res.status === 403) {
        break;
      }
    }

    if (!upstreamRes || !upstreamRes.body) {
      if (!audio && lastUser?.content) {
        return streamTextAsSse(
          buildLocalStudioResponse(lastUser.content, mode)
        );
      }
      return NextResponse.json(
        {
          error: "ASSISTANT_UPSTREAM_ERROR",
          message: "Ask NeuraGen voice is temporarily unavailable. Please use text chat or /contact.",
        },
        { status: 502 }
      );
    }

    const encoder = new TextEncoder();
    const decoder = new TextDecoder();

    const stream = new ReadableStream({
      async start(controller) {
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({ meta: { engine: "Ask NeuraGen" } })}\n\n`
          )
        );

        const reader = upstreamRes!.body!.getReader();
        let buffer = "";

        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });

            const lines = buffer.split("\n");
            buffer = lines.pop() ?? "";

            for (const rawLine of lines) {
              const line = rawLine.trim();
              if (!line.startsWith("data:")) continue;
              const jsonStr = line.slice(5).trim();
              if (!jsonStr || jsonStr === "[DONE]") continue;

              try {
                const parsed = JSON.parse(jsonStr);
                const chunkText =
                  parsed?.candidates?.[0]?.content?.parts
                    ?.filter((p: { thought?: boolean; text?: string }) => !p.thought && Boolean(p.text))
                    ?.map((p: { text?: string }) => p.text ?? "")
                    .join("") ?? "";
                if (chunkText) {
                  controller.enqueue(
                    encoder.encode(
                      `data: ${JSON.stringify({ text: chunkText })}\n\n`
                    )
                  );
                }
              } catch {
                // Ignore partial JSON frames
              }
            }
          }
        } finally {
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "INTERNAL_ERROR", message: "Unable to process Ask NeuraGen request." },
      { status: 500 }
    );
  }
}
