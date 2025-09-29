# llm_query_v2.py
from __future__ import annotations
from typing import Iterable, Tuple
import argparse

from langchain_huggingface import HuggingFaceEmbeddings
from langchain_chroma import Chroma

from langchain_ollama.chat_models import ChatOllama
from langchain.prompts import ChatPromptTemplate
from langchain.schema.output_parser import StrOutputParser
from langchain.schema.runnable import RunnablePassthrough

PERSIST_DIR = "./chroma_langchain_db"
COLLECTION = "research_collection"

DEFAULT_MODEL = "gemma3:latest"  # e.g., "llama3.1" also works via Ollama
TEMPERATURE = 0.2
MAX_CHUNK_CHARS = 1400  # keep context compact for local models

SYSTEM_PROMPT = """You are a careful analyst. Use ONLY the provided context.
If the answer isn’t in the context, say so briefly.
Be concise and factual."""

PROMPT = ChatPromptTemplate.from_messages(
    [
        ("system", SYSTEM_PROMPT),
        ("human", "Question: {question}\n\nContext:\n{context}"),
    ]
)

def build_retriever(
    k: int = 4,
    fetch_k: int | None = None,
    lambda_mult: float = 0.5,
    score_threshold: float | None = None,
):
    """Build an MMR retriever with sensible knobs."""
    embeddings = HuggingFaceEmbeddings(
        model_name="sentence-transformers/all-mpnet-base-v2",
        encode_kwargs={"normalize_embeddings": True},
    )
    vs = Chroma(
        collection_name=COLLECTION,
        embedding_function=embeddings,
        persist_directory=PERSIST_DIR,
    )

    fetch_k = fetch_k or max(k * 4, 10)
    kwargs = {"k": k, "fetch_k": fetch_k, "lambda_mult": lambda_mult}
    if score_threshold is not None:
        # Chroma supports score filtering when using similarity; with MMR,
        # thresholding happens post-hoc below.
        kwargs["score_threshold"] = score_threshold

    return vs.as_retriever(search_type="mmr", search_kwargs=kwargs)

def _truncate(text: str, limit: int = MAX_CHUNK_CHARS) -> str:
    text = (text or "").strip()
    return text if len(text) <= limit else text[: limit - 1].rstrip() + "…"

def _format_doc_line(doc) -> Tuple[str, str]:
    src = doc.metadata.get("source", "unknown")
    # Prefer human-friendly labels if you stored them during ingestion
    page = doc.metadata.get("page_label", doc.metadata.get("page", ""))
    label = f"{src}, p.{page}" if page != "" else src
    content = _truncate(doc.page_content)
    return label, f"[{label}] {content}"

def _format_context_and_sources(docs: Iterable) -> Tuple[str, str]:
    lines = []
    seen_labels = set()
    ordered_unique_labels = []
    for d in docs:
        label, line = _format_doc_line(d)
        lines.append(line)
        if label not in seen_labels:
            seen_labels.add(label)
            ordered_unique_labels.append(label)
    context = "\n\n".join(lines)
    sources = "\n".join(f"- {lab}" for lab in ordered_unique_labels) if ordered_unique_labels else ""
    return context, sources

def build_llm(model_name: str = DEFAULT_MODEL, temperature: float = TEMPERATURE, streaming: bool = False):
    callbacks = []
    if streaming:
        from langchain.callbacks.streaming_stdout import StreamingStdOutCallbackHandler
        callbacks = [StreamingStdOutCallbackHandler()]
    return ChatOllama(model=model_name, temperature=temperature, callbacks=callbacks)

def answer(
    question: str,
    *,
    k: int = 4,
    fetch_k: int | None = None,
    lambda_mult: float = 0.5,
    model_name: str = DEFAULT_MODEL,
    temperature: float = TEMPERATURE,
    streaming: bool = False,
    score_threshold: float | None = None,
) -> str:
    retriever = build_retriever(k=k, fetch_k=fetch_k, lambda_mult=lambda_mult, score_threshold=score_threshold)

    docs = retriever.invoke(question)
    if score_threshold is not None:
        # Chroma returns distances; retriever abstracts it away, so we can only do coarse filtering here.
        # If you stored scores, you could filter earlier. This keeps it simple.
        docs = docs[:k]

    if not docs:
        return "I couldn’t find this in the knowledge base.\n\nSources:\n(none)"

    context, sources_list = _format_context_and_sources(docs)

    llm = build_llm(model_name=model_name, temperature=temperature, streaming=streaming)

    # rag_chain = (
    #     {"context": RunnablePassthrough(), "question": RunnablePassthrough()}
    #     | (lambda x: {"context": context, "question": question})
    #     | PROMPT
    #     | llm
    #     | StrOutputParser()
    # )

    # reply = rag_chain.invoke({"context": context, "question": question})
    
    rag_chain = PROMPT | llm | StrOutputParser()
    reply = rag_chain.invoke({"context": context, "question": question})
    
    
    # Append deterministic sources (don’t rely on the model to write them)
    reply = reply.strip()
    reply += f"\n\nSources reviewed:\n{sources_list if sources_list else '(none)'}"
    return reply

def main():
    parser = argparse.ArgumentParser(description="Costco RAG query")
    parser.add_argument("question", nargs="*", help="Your question (default example used if empty)")
    parser.add_argument("--k", type=int, default=4)
    parser.add_argument("--fetch-k", type=int, default=None)
    parser.add_argument("--lambda-mult", type=float, default=0.5)
    parser.add_argument("--model", type=str, default=DEFAULT_MODEL)
    parser.add_argument("--temp", type=float, default=TEMPERATURE)
    parser.add_argument("--stream", action="store_true")
    parser.add_argument("--score-threshold", type=float, default=None)
    args = parser.parse_args()

    q = "where was the first warehouse?" if not args.question else " ".join(args.question)
    print(answer(
        q,
        k=args.k,
        fetch_k=args.fetch_k,
        lambda_mult=args.lambda_mult,
        model_name=args.model,
        temperature=args.temp,
        streaming=args.stream,
        score_threshold=args.score_threshold,
    ))

if __name__ == "__main__":
    main()
