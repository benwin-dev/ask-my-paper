```md
# Next.js UI for Costco RAG (Python backend)


This app provides a simple UI to query your local Costco RAG built in Python. It calls your `query_costco_rag.py` via a Next.js API route and returns JSON (answer + sources).


## Prereqs
- Node 18+
- Python 3.10+ with your venv already set up
- Chroma DB already populated (run your `index_costco.py` once)
- Ollama daemon running locally (e.g., `ollama serve`) and your model pulled


## 1) Add a JSON flag to your Python script (minimal patch)
Ensure your `query_costco_rag.py` can output **pure JSON** so the API can parse it.


<See the `query_costco_rag.py` patch below>


## 2) Install and run Next.js
```bash
npx create-next-app@latest my-rag-ui --typescript --app --eslint
cd my-rag-ui
# Optional styling with Tailwind
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```


Edit `tailwind.config.ts` content paths to include `./app/**/*` and `./components/**/*`.


Add the files from this repo into your project.


## 3) Environment variables (optional)
If `python` isn’t on PATH, set a full path:
```
# .env.local
PYTHON_BIN=/Users/you/path/to/venv/bin/python
MODEL_TAG=llama3.1:8b-instruct
```


## 4) Start servers
```bash
# terminal 1: Next.js
npm run dev


# terminal 2: (optional) ensure Ollama is up
ollama serve


# terminal 3: (optional) re-index if needed
python index_costco.py
```


## 5) Use the UI
Open http://localhost:3000, ask a question (e.g., "Where was the first warehouse?").
```