import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 overflow-hidden">
      {/* Decorative Background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl" />
        <svg className="absolute inset-x-0 top-20 mx-auto max-w-5xl opacity-30" viewBox="0 0 1200 200" fill="none">
          <defs>
            <linearGradient id="g" x1="0" x2="1">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
          </defs>
          <path d="M0 120 C 200 60, 400 180, 600 120 S 1000 60, 1200 120" stroke="url(#g)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
      {/* Navigation */}
      <nav className="px-6 py-4">
        <div className="mx-auto max-w-6xl flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">❕</span>
            </div>
            <span className="text-xl font-bold text-gray-900">AskMyPaper</span>
          </div>
          <Link 
            href="/query"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            Start Querying
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/70 px-3 py-1 text-sm text-blue-700 backdrop-blur">
            <span className="inline-block h-2 w-2 rounded-full bg-blue-600" />
            Private, local-first RAG
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 mt-4 mb-4">
            Search Research Papers
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mt-1">
              Like Never Before
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            A RAG app to search and query research papers locally with Chroma and Ollama. 
            Get instant, contextual answers from your library - privately, on your machine.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/query"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors shadow-lg hover:shadow-xl"
            >
              Start Querying Papers
            </Link>
            <button className="border-2 border-gray-300 hover:border-gray-400 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg transition-colors">
              View Documentation
            </button>
          </div>

          {/* Hero Preview Card */}
          <div className="mx-auto mt-10 w-full max-w-3xl rounded-2xl bg-white/80 p-4 shadow-lg ring-1 ring-black/5 backdrop-blur">
            <div className="rounded-xl border bg-white p-4 text-left">
              <div className="mb-3 flex items-center justify-between">
                <div className="font-medium text-gray-900">Quick Preview</div>
                <span className="text-xs text-gray-500">No data leaves your device</span>
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                <div className="md:col-span-2">
                  <div className="text-sm text-gray-700 mb-1">Ask a question</div>
                  <div className="rounded-lg border p-3 text-gray-500">e.g., Summarize related work for section 2</div>
                </div>
                <div>
                  <div className="text-sm text-gray-700 mb-1">Model</div>
                  <div className="rounded-lg border p-3 text-gray-500">gemma3:latest</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="px-6">
        <div className="mx-auto max-w-6xl grid gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:grid-cols-3">
          <div className="text-center">
            <div className="text-3xl font-extrabold text-gray-900">100%</div>
            <div className="text-sm text-gray-600">Local processing</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-extrabold text-gray-900">Low-latency</div>
            <div className="text-sm text-gray-600">retrieval</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-extrabold text-gray-900">Configurable</div>
            <div className="text-sm text-gray-600">k • fetch_k • λ • temperature</div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-3">How it works</h2>
            <p className="text-lg text-gray-600">Set up in minutes - iterate in seconds</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-white p-6 shadow ring-1 ring-black/5">
              <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white font-bold">1</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-1">Index your PDFs</h3>
              <p className="text-gray-600">Use the provided Python indexer to embed and store papers in Chroma.</p>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow ring-1 ring-black/5">
              <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white font-bold">2</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-1">Tune retrieval</h3>
              <p className="text-gray-600">Adjust k, fetch_k, and λ for the right balance of relevance and diversity.</p>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow ring-1 ring-black/5">
              <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white font-bold">3</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-1">Ask anything</h3>
              <p className="text-gray-600">Query locally with Ollama-backed models for private, grounded answers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-20 bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Powerful RAG Capabilities
            </h2>
            <p className="text-xl text-gray-600">
              Advanced retrieval and generation features for research paper analysis
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Semantic Search</h3>
              <p className="text-gray-600">
                Find relevant information using natural language queries with vector similarity search
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Local Processing</h3>
              <p className="text-gray-600">
                Keep your research private with completely local processing using Ollama models
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Fast Retrieval</h3>
              <p className="text-gray-600">
                Lightning-fast document retrieval with Chroma vector database optimization
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="px-6 py-20 bg-gray-50">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Built with Modern Technology
            </h2>
            <p className="text-xl text-gray-600">
              Powered by cutting-edge AI and vector database technologies
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <span className="text-orange-600 font-bold">C</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Chroma Vector Database</h3>
                    <p className="text-gray-600">High-performance vector storage and similarity search</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <span className="text-green-600 font-bold">O</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Ollama Integration</h3>
                    <p className="text-gray-600">Local LLM inference with multiple model support</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-blue-600 font-bold">R</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">RAG Architecture</h3>
                    <p className="text-gray-600">Retrieval-Augmented Generation for accurate responses</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Features</h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">Configurable retrieval parameters (k, fetch_k, λ)</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">Multiple LLM model support</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">Adjustable temperature settings</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">Source citation and attribution</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">Real-time query processing</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Transform Your Research?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Start querying your research papers with advanced RAG technology today
          </p>
          <Link 
            href="/query"
            className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg transition-colors shadow-lg hover:shadow-xl inline-block"
          >
            Get Started Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 bg-gray-900">
        <div className="mx-auto max-w-6xl text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-6 h-6 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-xs">❕</span>
            </div>
            <span className="text-lg font-bold text-white">AskMyPaper</span>
          </div>
          <p className="text-gray-400">
            A RAG app to search and query research papers locally with Chroma and Ollama
          </p>
        </div>
      </footer>
    </main>
  );
}
