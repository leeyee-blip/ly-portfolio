-- Vercel Postgres + pgvector schema for RAG chat over content/work/*.md
-- Run once against the Vercel Postgres instance (psql or dashboard SQL editor).

CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS work_chunks (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug         text NOT NULL,           -- content/work/[slug].md this chunk came from
  chunk_index  int  NOT NULL,           -- order of chunk within the doc
  content      text NOT NULL,           -- raw chunk text
  embedding    vector(1024) NOT NULL,   -- Voyage AI embedding
  metadata     jsonb,                   -- title/type/tags for filtering/display
  created_at   timestamptz NOT NULL DEFAULT now(),
  UNIQUE (slug, chunk_index)
);

-- Approximate nearest-neighbor index for cosine similarity search.
CREATE INDEX IF NOT EXISTS work_chunks_embedding_idx
  ON work_chunks
  USING ivfflat (embedding vector_cosine_ops)
  WITH (lists = 100);
