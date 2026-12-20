import { NextRequest, NextResponse } from "next/server";
import {
  generateNeuraGenReply,
  type AssistantHistoryItem,
  type AssistantMode,
} from "@/lib/neuragen-assistant";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      messages?: AssistantHistoryItem[];
      mode?: AssistantMode;
      currentPath?: string;
    };

    const messages = Array.isArray(body.messages) ? body.messages : [];
    const mode: AssistantMode =
      body.mode === "voice" || body.mode === "scope" ? body.mode : "chat";
    const currentPath =
      typeof body.currentPath === "string" ? body.currentPath : "/";

    const lastUser = [...messages].reverse().find((m) => m.role === "user");
    if (!lastUser || !lastUser.content.trim()) {
      return NextResponse.json(
        { error: "Please enter a message." },
        { status: 400 }
      );
    }

    const reply = generateNeuraGenReply({
      messages,
      mode,
      currentPath,
    });

    const encoder = new TextEncoder();
    const tokens = reply.text.split(/(\s+)/);

    const stream = new ReadableStream({
      async start(controller) {
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({
              meta: {
                engine: "NeuraGen Studio AI",
                navigateTo: reply.navigateTo ?? null,
                suggestedLinks: reply.suggestedLinks,
                serviceOption: reply.serviceOption ?? null,
              },
            })}\n\n`
          )
        );

        let batch = "";
        for (let i = 0; i < tokens.length; i++) {
          batch += tokens[i];
          if (i % 6 === 5 || i === tokens.length - 1) {
            controller.enqueue(
              encoder.encode(`data: ${JSON.stringify({ text: batch })}\n\n`)
            );
            batch = "";
            await new Promise((r) => setTimeout(r, 14));
          }
        }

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
  } catch {
    return NextResponse.json(
      { error: "INTERNAL_ERROR", message: "Unable to process request right now." },
      { status: 500 }
    );
  }
}
