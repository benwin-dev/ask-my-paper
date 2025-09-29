"use client";
import { useRef, useState } from "react";
import Link from "next/link";

export default function QueryPage() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<string>("");
  const [loading, setLoading] = useState(false);

  // knobs
  const [k, setK] = useState(4);
  const [fetchK, setFetchK] = useState<number | "">("");
  const [lambdaMult, setLambdaMult] = useState(0.5);
  const [model, setModel] = useState("gemma3:latest");
  const [temperature, setTemperature] = useState(0.2);
  // dummy uploader state
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  async function onAsk(e: React.FormEvent) {
    e.preventDefault();
    if (!question.trim()) return;
    setLoading(true);
    setAnswer("");
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          k,
          fetch_k: fetchK === "" ? null : Number(fetchK),
          lambda_mult: lambdaMult,
          model,
          temperature,
        }),
      });
      const data = await res.json();
      if (data.ok) setAnswer(String(data.answer || ""));
      else setAnswer(`Error: ${data.error || "Unknown"}`);
    } catch (err: any) {
      setAnswer(`Error: ${err?.message || "Failed"}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-dvh bg-gray-50 text-gray-900">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <Link href="/" className="text-blue-600 hover:text-blue-800 text-sm mb-2 inline-block">
              ← Back to Home
            </Link>
            <h1 className="text-3xl font-bold">AskMyPaper</h1>
            <p className="text-sm text-gray-600">Query your research papers using advanced RAG technology</p>
          </div>
          <div className="hidden md:block text-xs text-gray-500">Local • Private • Fast</div>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Left: inputs */}
          <div className="space-y-6">
            {/* Dummy PDF Uploader */}
            <section className="rounded-2xl bg-white p-4 shadow ring-1 ring-black/5">
              <h2 className="mb-2 text-lg font-semibold">Upload PDF Here</h2>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null;
                      setPdfFile(file);
                    }}
                    className="block w-full text-sm text-gray-700 file:mr-4 file:rounded-lg file:border-0 file:bg-gray-900 file:px-4 file:py-2 file:text-white hover:file:bg-black"
                  />
                  {pdfFile && (
                    <span className="text-sm text-gray-600 truncate max-w-[200px]" title={pdfFile.name}>
                      {pdfFile.name}
                    </span>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      // clear selected file (dummy: no upload performed)
                      setPdfFile(null);
                      if (fileInputRef.current) {
                        fileInputRef.current.value = "";
                      }
                    }}
                    className="rounded-xl border px-4 py-2 text-sm"
                    disabled={!pdfFile}
                  >
                    Delete
                  </button>
                </div>
              </div>
              <p className="mt-2 text-xs text-gray-500">This is a placeholder uploader. No files are actually uploaded.</p>
            </section>

            {/* Question card */}
            <section className="rounded-2xl bg-white p-4 shadow ring-1 ring-black/5">
              <form onSubmit={onAsk} className="space-y-4">
                <label className="block">
                  <span className="mb-1 block text-sm font-medium">Question</span>
                  <textarea
                    className="w-full resize-y rounded-xl border p-3 focus:outline-none focus:ring"
                    rows={4}
                    placeholder="e.g., Where was the first warehouse?"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                  />
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="submit"
                    className="rounded-xl bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                    disabled={loading}
                  >
                    {loading ? "Asking…" : "Ask"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnswer("")}
                    className="rounded-xl border px-4 py-2"
                  >
                    Clear
                  </button>
                </div>
              </form>
            </section>

            {/* Retrieval settings */}
            <section className="rounded-2xl bg-white p-4 shadow ring-1 ring-black/5">
              <h3 className="mb-3 text-base font-semibold text-gray-900">Retrieval Settings</h3>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                <div>
                  <label className="block text-sm font-medium">k</label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    className="w-full rounded-lg border p-2"
                    value={k}
                    onChange={(e) => setK(parseInt(e.target.value || "4"))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium">fetch_k</label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    className="w-full rounded-lg border p-2"
                    value={fetchK}
                    onChange={(e) =>
                      setFetchK(
                        e.target.value === "" ? "" : parseInt(e.target.value)
                      )
                    }
                    placeholder="auto"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium">λ (MMR)</label>
                  <input
                    type="number"
                    step="0.05"
                    min={0}
                    max={1}
                    className="w-full rounded-lg border p-2"
                    value={lambdaMult}
                    onChange={(e) =>
                      setLambdaMult(parseFloat(e.target.value || "0.5"))
                    }
                  />
                </div>
              </div>
            </section>

            {/* Model settings */}
            <section className="rounded-2xl bg-white p-4 shadow ring-1 ring-black/5">
              <h3 className="mb-3 text-base font-semibold text-gray-900">Model Settings</h3>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium">Model (Ollama)</label>
                  <input
                    className="w-full rounded-lg border p-2"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    placeholder="gemma3:latest"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium">Temperature</label>
                  <input
                    type="number"
                    step="0.1"
                    min={0}
                    max={2}
                    className="w-full rounded-lg border p-2"
                    value={temperature}
                    onChange={(e) =>
                      setTemperature(parseFloat(e.target.value || "0.2"))
                    }
                  />
                </div>
              </div>
            </section>
          </div>

          {/* Right: answer panel */}
          <div>
            <section className="sticky top-6 rounded-2xl bg-white p-4 shadow ring-1 ring-black/5">
              <div className="mb-2 flex items-center justify-between">
                <h2 className="text-lg font-semibold">Answer</h2>
                <span className="text-xs text-gray-500">Rendered in real-time</span>
              </div>
              <pre className="min-h-[320px] whitespace-pre-wrap rounded-xl border bg-gray-50 p-4 text-sm">
                {answer || ""}
              </pre>
            </section>

            <footer className="mt-6 text-xs text-gray-500">
              Tip: The Python script appends a Sources list. You can parse & render them as badges.
            </footer>
          </div>
        </div>
      </div>
    </main>
  );
}
