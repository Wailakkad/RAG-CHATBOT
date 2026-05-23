import { createClient } from "@supabase/supabase-js";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { GoogleGenerativeAI } from "@google/generative-ai";
import * as fs from "fs";
import * as path from "path";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_KEY!
);

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

async function embedText(text: string): Promise<number[]> {
  const model = genAI.getGenerativeModel({ model: "gemini-embedding-001" });
  const result = await model.embedContent({ content: { role: "user", parts: [{ text }] }, outputDimensionality: 768 } as any);
  return result.embedding.values;
}

async function main() {
  const filePath = path.join(process.cwd(), "data", "natural-baby.txt");
  const rawText = fs.readFileSync(filePath, "utf-8");
  console.log(`File loaded: ${rawText.length} characters`);

  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 500,
    chunkOverlap: 50,
  });

  const chunks = await splitter.splitText(rawText);
  console.log(`Split into ${chunks.length} chunks`);

  for (let i = 0; i < chunks.length; i++) {
    const embedding = await embedText(chunks[i]);

    const { error } = await supabase.from("documents").insert({
      content: chunks[i],
      metadata: { source: "natural-baby.txt", chunkIndex: i },
      embedding: embedding,
    });

    if (error) console.error(`Chunk ${i + 1} failed:`, error);
    else console.log(`Chunk ${i + 1}/${chunks.length} inserted`);

    await new Promise((r) => setTimeout(r, 200));
  }

  console.log("Embedding complete");
}

main().catch(console.error);