import { NextRequest, NextResponse } from "next/server";
import { env } from "@/lib/env";
import { GoogleGenAI } from "@google/genai";

const MODEL = "gemini-2.5-flash-image-preview"; // Preview as per docs

export const runtime = "nodejs"; // Use Node for Buffer and broader compat
export const maxDuration = 60; // seconds

type GenerateResponse = {
  imageBase64: string;
};

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") || "";

  let style = "Formal Suit";
  let imageBase64Input: string | undefined;
  let mimeType: string = "image/png";

    if (contentType.includes("application/json")) {
      const body = await req.json();
      style = body.style || style;
      imageBase64Input = body.image as string | undefined;
      if (typeof body.mimeType === "string" && body.mimeType.startsWith("image/")) {
        mimeType = body.mimeType;
      }
    } else if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      style = (form.get("style") as string) || style;
      const file = form.get("image") as File | null;
      if (file) {
        const buf = Buffer.from(await file.arrayBuffer());
        imageBase64Input = buf.toString("base64");
        if (file.type && file.type.startsWith("image/")) {
          mimeType = file.type;
        }
      }
    } else {
      return NextResponse.json({ error: "Unsupported content type" }, { status: 415 });
    }

    if (!imageBase64Input) {
      return NextResponse.json({ error: "Missing image" }, { status: 400 });
    }

    const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });

    const prompt = `Generate a professional LinkedIn-style headshot. Keep the person’s face realistic, clear, and sharp. Apply style: ${style}. Ensure formal attire, clean background, and professional studio lighting.`;

  const result = await ai.models.generateContent({
      model: MODEL,
      contents: [
        { text: prompt },
        {
          inlineData: {
      mimeType,
            data: imageBase64Input,
          },
        },
      ],
    });

    // Find first image part in response
    let outputBase64: string | undefined;
    type Part = { inlineData?: { data?: string }; text?: string };
    const candidates = (result as { candidates?: Array<{ content?: { parts?: Part[] } }> }).candidates || [];
    for (const cand of candidates) {
      const parts = cand.content?.parts || [];
      for (const part of parts) {
        if (part.inlineData?.data) {
          outputBase64 = part.inlineData.data;
          break;
        }
      }
      if (outputBase64) break;
    }

    if (!outputBase64) {
      return NextResponse.json({ error: "No image returned by model" }, { status: 502 });
    }

    const payload: GenerateResponse = { imageBase64: outputBase64 };
    return NextResponse.json(payload);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Server error";
    console.error("/api/generate error", err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
