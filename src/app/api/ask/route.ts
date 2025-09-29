import { NextResponse } from "next/server";
import { z } from "zod";
import { runPythonQuery } from "@/lib/python";

const BodySchema = z.object({
  question: z.string().min(1),
  k: z.number().int().positive().max(20).optional(),
  fetch_k: z.number().int().positive().max(100).nullable().optional(),
  lambda_mult: z.number().min(0).max(1).optional(),
  model: z.string().optional(),
  temperature: z.number().min(0).max(2).optional(),
  streaming: z.boolean().optional(),
  score_threshold: z.number().nullable().optional(),
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const body = BodySchema.parse(json);

    const args: string[] = [];

    // positional question (query_costco_rag.py accepts positional question)
    args.push(body.question);

    if (body.k) args.push("--k", String(body.k));
    if (body.fetch_k != null) args.push("--fetch-k", String(body.fetch_k));
    if (body.lambda_mult != null)
      args.push("--lambda-mult", String(body.lambda_mult));
    if (body.model) args.push("--model", body.model);
    if (body.temperature != null) args.push("--temp", String(body.temperature));
    if (body.streaming) args.push("--stream");
    if (body.score_threshold != null)
      args.push("--score-threshold", String(body.score_threshold));

    const stdout = await runPythonQuery(args);

    // Python prints the final answer text. We just return it as-is.
    return NextResponse.json({ ok: true, answer: stdout });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json(
      { ok: false, error: err?.message || "Failed to run query" },
      { status: 500 }
    );
  }
}
