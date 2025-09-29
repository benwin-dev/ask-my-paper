import { execa } from "execa";

// Adjust these if your Python env / file paths differ
export const PYTHON_BIN = "/Users/benwin/Documents/semantic_search/venv/bin/python" // "python" or "python3"
// export const WORK_DIR = process.env.RAG_WORKDIR || process.cwd();
export const WORK_DIR = "/Users/benwin/Documents/semantic_search"

// Absolute or relative path to your script
export const QUERY_SCRIPT =
  process.env.RAG_QUERY_SCRIPT || "llm_query_v2.py";

export async function runPythonQuery(args: string[]) {
  console.log("WORK_DIR: ", WORK_DIR);

  const subprocess = execa(PYTHON_BIN, [QUERY_SCRIPT, ...args], {
    cwd: WORK_DIR,
    env: {
      ...process.env,
      OLLAMA_HOST: process.env.OLLAMA_HOST || "http://127.0.0.1:11434", // if needed
    },
  });

  const { stdout } = await subprocess;
  return stdout;
}
