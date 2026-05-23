import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { GoogleGenerativeAI } from "@google/generative-ai";
import Groq from "groq-sdk";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY! });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
);

async function generateEmbedding(text: string): Promise<number[]> {
  const model = genAI.getGenerativeModel({ model: "gemini-embedding-001" });
  const result = await model.embedContent({ content: { role: "user", parts: [{ text }] }, outputDimensionality: 768 } as any);
  return result.embedding.values;
}

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Invalid message" }, { status: 400 });
    }

    // 1. Embed the user question
    const queryEmbedding = await generateEmbedding(message);

    // 2. Search Supabase
    const { data: matches, error } = await supabase.rpc("match_documents", {
      query_embedding: queryEmbedding,
      match_count: 5,
      filter: {},
    });

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json({ error: "Search failed" }, { status: 500 });
    }

    // 3. Check similarity threshold
    if (!matches || matches.length === 0 || (matches[0]?.similarity ?? 0) < 0.5) {
      return NextResponse.json({
        answer: "I can only answer questions about Natural Baby products.",
        sourceChunks: [],
      });
    }

    // 4. Build context from matched chunks
    const contextText = matches
      .map((m: { content: string }) => m.content)
      .join("\n\n---\n\n");

    // 5. Generate answer with Groq
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0.4,
      max_tokens: 512,
      messages: [
        {
          role: "system",
          content:
            "You are a helpful assistant for Natural Baby products. Answer ONLY based on the provided context.",
        },
        {
          role: "user",
          content: `Context:\n${contextText}\n\nQuestion: ${message}`,
        },
      ],
    });

    const answer =
      completion.choices[0]?.message?.content ?? "Could not generate a response.";

    return NextResponse.json({ answer, sourceChunks: matches });

  } catch (error) {
    console.error("Chat error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}