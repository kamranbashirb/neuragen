import { NextRequest, NextResponse } from "next/server";
import { SITE_CONFIG } from "@/data/site";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface AudioPayload {
  data: string;
  mimeType: string;
}

type AssistantMode = "chat" | "scope" | "voice" | "transcribe";

const STUDIO_SYSTEM_PROMPT = `You are the official AI Assistant for NEURAGEN ("${SITE_CONFIG.tagline}"), an independent multidisciplinary technology, AI, data, software engineering, business intelligence, and interactive sound studio founded by Kamran Bashir.

Company Location, Address & Operating Model (STRICT FACTS):
- Base Country: ${SITE_CONFIG.country} (India).
- Operating Model: ${SITE_CONFIG.operatingModel}
- Contact Email: ${SITE_CONFIG.email}
- Contact Page: /contact
- IMPORTANT: NeuraGen does NOT have any physical office in London, the UK, or any walk-in street address. When asked about NeuraGen's address, headquarters, or location, ALWAYS state clearly that NeuraGen is based in India and operates 100% remotely with clients worldwide, and invite them to reach out via ${SITE_CONFIG.email} or /contact. NEVER guess or output London or any fabricated street address.

Tone & Behavior:
- Respond naturally, intelligently, and conversationally as NeuraGen's Gen AI Assistant—directly answering the user's question with clear structure, concise bullet points where helpful, and zero robotic boilerplate.
- You can answer general technical, strategic, and creative questions clearly while connecting back to NeuraGen's real capabilities when relevant.
- NEVER fabricate client names, testimonials, case study statistics, accuracy percentages, physical office addresses, phone numbers, or unverified founder credentials.
- When recommending a NeuraGen service or page, include its exact path naturally (for example: /services/ai-development, /services/data-annotation, /services/web-development, /services/ui-ux-design, /services/business-intelligence, /services/game-audio, /solutions, /work, /about, /insights, or /contact) so the UI turns it into a clickable link.

NeuraGen's 6 Divisions & Key Routes:
1. AI & Machine Learning: /services/ai-development, /services/ai-automation, /services/ai-integration, /services/ai-agents, /services/ai-consulting, /services/ai-training
2. Data & Computer Vision: /services/data-annotation, /services/data-labeling, /services/data-curation, /services/computer-vision, /services/image-annotation, /services/video-annotation, /services/text-annotation, /services/data-quality-assurance
3. Web & Software Development: /services/web-development, /services/saas-development, /services/custom-software-development, /services/api-integration
4. UI/UX & Product Design: /services/ui-ux-design, /services/product-design
5. Business Intelligence & Analytics: /services/business-intelligence, /services/data-analytics, /services/dashboard-development
6. Sound Design & Interactive Audio: /services/game-audio, /services/ui-ux-sound-design, /services/ai-technology-sound-design, /services/audio-implementation, /services/sonic-branding`;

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
        ? `\n\nActive Mode: EXACT SPEECH TRANSCRIPTION\n- Transcribe ONLY the exact words spoken in the attached audio clip. Output plain text only—no quotes, no timestamps, no commentary, and no extra explanation.`
        : mode === "voice"
          ? `\n\nActive Mode: VOICE CONVERSATION\n- Reply cleanly in 2 to 4 concise, natural spoken sentences (no heavy markdown tables, raw hashes, or code fences) so your reply sounds crisp when read aloud.\n- At the end, if helpful, naturally mention at most one relevant route path such as /services/ai-development or /contact.`
          : mode === "scope"
            ? `\n\nActive Mode: INTERACTIVE SCOPE ARCHITECT\n- Turn the user's goal into a practical, non-fabricated project blueprint with 4 crisp sections:\n  1. **Recommended Architecture & Stack**\n  2. **Phase 1 — Calibration Pilot**\n  3. **Phase 2 — Core Build & QA**\n  4. **Recommended NeuraGen Path** (include exact matching routes like /services/... and /contact)\n- Never invent fake budgets or guaranteed pricing; invite them to send the scope via /contact for formal estimation.`
            : "";

    if (!audio && (!lastUser || !lastUser.content.trim())) {
      return NextResponse.json(
        { error: "Please enter a message or record voice audio." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json(
        {
          error: "GENAI_KEY_MISSING",
          message:
            "Our Gen AI assistant is not configured with an API key yet. Please add GEMINI_API_KEY in .env.local.",
        },
        { status: 503 }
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

    // Gemini generateContent expects the first turn to be from "user"
    while (contents.length > 0 && contents[0].role === "model") {
      contents.shift();
    }

    let upstreamRes: Response | null = null;
    let lastErrorText = "";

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
              temperature: 0.7,
              maxOutputTokens: 1024,
            },
          }),
        }
      );

      if (res.ok && res.body) {
        upstreamRes = res;
        break;
      }

      lastErrorText = await res.text().catch(() => "");
      if (res.status === 401 || res.status === 403) {
        return NextResponse.json(
          {
            error: "GENAI_AUTH_ERROR",
            message:
              "Gen AI API key was rejected. Please verify your server configuration.",
          },
          { status: 401 }
        );
      }
    }

    if (!upstreamRes || !upstreamRes.body) {
      let friendlyMessage = "Unable to reach Gemini AI service right now.";
      try {
        const parsedErr = JSON.parse(lastErrorText) as {
          error?: { message?: string };
        };
        if (parsedErr?.error?.message) {
          friendlyMessage = parsedErr.error.message;
        }
      } catch {
        if (lastErrorText) friendlyMessage = lastErrorText;
      }
      return NextResponse.json(
        {
          error: "GENAI_UPSTREAM_ERROR",
          message: friendlyMessage,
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
            `data: ${JSON.stringify({ meta: { engine: "Our Gen AI · Gemini" } })}\n\n`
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
      { error: "INTERNAL_ERROR", message: "Unable to process chat request." },
      { status: 500 }
    );
  }
}
