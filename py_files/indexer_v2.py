# indexer_v2.py
from __future__ import annotations
from pathlib import Path
from hashlib import sha1
import re
import argparse
import os

from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_chroma import Chroma

DEFAULT_PDF = "./Attention_Is_All_You_Need.pdf"
PERSIST_DIR = "./chroma_langchain_db"
COLLECTION = "research_collection"

def clean_text(t: str) -> str:
    if not t:
        return ""
    t = t.replace("\r\n", "\n")
    t = re.sub(r"-\n", "", t)
    t = re.sub(r"\n{2,}", "\n\n", t)
    t = re.sub(r"[ \t]+\n", "\n", t)
    t = re.sub(r"\n", " ", t)
    t = re.sub(r"[ \t]{2,}", " ", t)
    return t.strip()

def make_chunk_id(source_path: str, page_label: int, start_index: int, text: str) -> str:
    prefix = Path(source_path).stem
    h = sha1(f"{source_path}|{page_label}|{start_index}|{text[:160]}".encode("utf-8")).hexdigest()[:12]
    return f"{prefix}-{page_label}-{start_index}-{h}"

def main():
    parser = argparse.ArgumentParser(description="Index a Costco PDF into Chroma")
    parser.add_argument("--pdf", type=str, default=os.getenv("PDF_PATH", DEFAULT_PDF),
                        help="Path to PDF to index")
    parser.add_argument("--source-url", type=str, default=os.getenv("SOURCE_URL", "https://en.wikipedia.org/wiki/Costco"))
    parser.add_argument("--source-title", type=str, default=os.getenv("SOURCE_TITLE", "Costco — Wikipedia snapshot"))
    args = parser.parse_args()

    PDF_PATH = Path(args.pdf)
    if not PDF_PATH.exists():
        raise FileNotFoundError(f"PDF not found at {PDF_PATH.resolve()}")

    SOURCE_URL = args.source_url or None
    SOURCE_TITLE = args.source_title or None

    loader = PyPDFLoader(str(PDF_PATH))
    pages = loader.load()

    for p in pages:
        p.page_content = clean_text(p.page_content)
        p.metadata["source"] = str(PDF_PATH)
        p.metadata["source_display"] = PDF_PATH.name
        p.metadata["page_label"] = int(p.metadata.get("page", 0)) + 1
        if SOURCE_URL:
            p.metadata["source_url"] = SOURCE_URL
        if SOURCE_TITLE:
            p.metadata["title"] = SOURCE_TITLE

    splitter = RecursiveCharacterTextSplitter(
        separators=["\n\n", "\n", ". ", "? ", "! ", " ", ""],
        chunk_size=1200,
        chunk_overlap=150,
        add_start_index=True,
    )
    chunks = splitter.split_documents(pages)
    if not chunks:
        raise RuntimeError("No chunks produced; check PDF or splitter settings.")

    for c in chunks:
        meta = c.metadata
        meta.setdefault("source", str(PDF_PATH))
        meta.setdefault("source_display", PDF_PATH.name)
        meta.setdefault("page_label", int(meta.get("page", 0)) + 1)
        if SOURCE_URL:
            meta.setdefault("source_url", SOURCE_URL)
        if SOURCE_TITLE:
            meta.setdefault("title", SOURCE_TITLE)

    embeddings = HuggingFaceEmbeddings(
        model_name="sentence-transformers/all-mpnet-base-v2",
        encode_kwargs={"normalize_embeddings": True},
    )

    vector_store = Chroma(
        collection_name=COLLECTION,
        embedding_function=embeddings,
        persist_directory=PERSIST_DIR,
        collection_metadata={"hnsw:space": "cosine"},
    )

    # Re-index safely for this specific source path
    vector_store.delete(where={"source": str(PDF_PATH)})

    ids = [
        make_chunk_id(
            c.metadata["source"],
            c.metadata.get("page_label", int(c.metadata.get("page", 0)) + 1),
            c.metadata.get("start_index", 0),
            c.page_content,
        )
        for c in chunks
    ]
    vector_store.add_documents(chunks, ids=ids)

    try:
        vector_store.persist()
    except Exception:
        pass

    print(f"Indexed {len(chunks)} chunks from '{PDF_PATH.name}' into '{COLLECTION}' at '{PERSIST_DIR}'.")
    # Return a compact JSON-ish line for the UI to show
    print(f"RESULT::{{\"ok\": true, \"chunks\": {len(chunks)}, \"file\": \"{PDF_PATH.name}\"}}")

if __name__ == "__main__":
    main()
