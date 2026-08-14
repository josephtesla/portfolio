export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "code"; lang: string; code: string };

export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: string;
  tags: string[];
  blocks: BlogBlock[];
}

export const posts: Post[] = [
  {
    slug: "event-driven-backends-and-applied-ai",
    title: "Event-Driven Backends and Applied AI: Lessons from Shipping Both",
    description:
      "What building idempotent pipelines and hybrid retrieval systems has in common — and where the engineering actually lives.",
    date: "2026-08-10",
    readingTime: "8 min read",
    tags: ["Distributed Systems", "Applied AI", "Event-Driven", "Search"],
    blocks: [
      {
        type: "p",
        text: "For the last few years I've split my time between two worlds that are usually kept apart: event-driven backends that move money and data around reliably, and applied AI systems that have to be fast and correct at the same time. The longer I work in both, the more I notice they fail in the same ways — and reward the same instincts.",
      },
      {
        type: "h2",
        text: "The shape of an event pipeline",
      },
      {
        type: "p",
        text: "A pipeline that ingests tens of thousands of events a day looks simple on a whiteboard: source, queue, consumer, sink. The complexity is all in what the arrows don't show. Events arrive more than once. They arrive out of order. A consumer crashes halfway through processing. A downstream API is down for four minutes on a Tuesday.",
      },
      {
        type: "p",
        text: "The single decision that saves you from most of this is making every handler idempotent, keyed by a stable business identifier. If your consumer can safely process the same event twice and produce the same end state, at-least-once delivery stops being a liability and becomes a design assumption.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// Idempotent consumer: the work is keyed, the state transition is guarded.
async function handleEvent(event: TravelEvent) {
  const key = \`\${event.type}:\${event.sourceId}\`;

  const processed = await db.events.findOne({ dedupeKey: key });
  if (processed) return; // already applied this exact event

  await db.transaction(async (tx) => {
    const row = await tx.targets.upsert(
      { externalId: event.externalId },
      { $set: transform(event) }
    );
    await tx.events.insertOne({ dedupeKey: key, appliedAt: new Date() });
  });

  await queue.ack(event);
}`,
      },
      {
        type: "h2",
        text: "Exactly-once is a myth you design around",
      },
      {
        type: "p",
        text: "Distributed systems don't give you exactly-once processing for free. They give you at-least-once delivery and at-most-once delivery, and you get to pick your failure mode. In practice the winning combination is at-least-once delivery plus idempotent handlers plus a dead-letter queue for the poison messages that will eventually show up.",
      },
      {
        type: "ul",
        items: [
          "Key every unit of work by a stable business identifier, not a message offset",
          "Retry with exponential backoff and jitter — thundering herds are self-inflicted",
          "Route unrecoverable messages to a DLQ and alert on its growth, don't just park them",
          "Emit an event for every state transition; the outbox pattern beats two-phase commits",
        ],
      },
      {
        type: "p",
        text: "The same instincts carry over to applied AI work more directly than people expect. A retrieval system is an event pipeline where the events are queries.",
      },
      {
        type: "h2",
        text: "Where applied AI fits",
      },
      {
        type: "p",
        text: "Most business problems don't need a frontier model. They need the right document surfaced in under 50 milliseconds. That problem is called retrieval, and it's where a huge amount of applied AI work actually lives: hybrid search that combines lexical and semantic signals.",
      },
      {
        type: "h3",
        text: "BM25 is a hard baseline to beat",
      },
      {
        type: "p",
        text: "Lexical search with BM25 is stubbornly good. It handles exact matches, part numbers, names, and rare terms beautifully. Its weakness is vocabulary mismatch — the query says \"cheap hostels near the beach\" and the document says \"budget stays by the coast\". That's where dense embeddings earn their keep.",
      },
      {
        type: "h3",
        text: "Fusing the two: Reciprocal Rank Fusion",
      },
      {
        type: "p",
        text: "The trick isn't choosing between BM25 and vectors — it's merging their ranked lists. Reciprocal Rank Fusion does this with a constant k that down-weights documents ranked far down either list, and it consistently outperforms either signal alone in my experiments.",
      },
      {
        type: "code",
        lang: "python",
        code: `def rrf_scores(rankings: list[list[str]], k: int = 60) -> dict[str, float]:
    """Fuse multiple ranked lists via Reciprocal Rank Fusion."""
    scores: dict[str, float] = {}
    for ranked_list in rankings:
        for rank, doc_id in enumerate(ranked_list):
            scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)
    return dict(sorted(scores.items(), key=lambda x: x[1], reverse=True))

# bm25_results: top-100 from the lexical index
# vector_results: top-100 from pgvector cosine search
fused = rrf_scores([bm25_results, vector_results])`,
      },
      {
        type: "p",
        text: "When I built a hybrid engine over 500K documents this way — custom BM25 fused with sentence-transformer embeddings stored in pgvector — retrieval quality jumped 38% over the BM25 baseline, measured with MRR@10 on MS MARCO. The lesson wasn't that vectors are magic. It was that evaluation is the whole game: you can't improve what you can't measure.",
      },
      {
        type: "h2",
        text: "Production pragmatics",
      },
      {
        type: "p",
        text: "Retrieval systems in production have the same operational heartbeat as any backend service. The model quality is maybe 30% of the work. The rest is the plumbing that would feel familiar to any backend engineer:",
      },
      {
        type: "ul",
        items: [
          "Embed everything ahead of time and cache aggressively — inference at query time is a latency budget you rarely have",
          "Keep embeddings and metadata in the same datastore (pgvector) so filtering and ranking share one round trip",
          "Load-test with real query distributions, not synthetic ones — 26ms p50 means nothing if your tail is 500ms",
          "Version your index and your prompt like you version an API — rollback plans are not optional",
        ],
      },
      {
        type: "p",
        text: "None of this is exotic. It's the same discipline that makes an event pipeline trustworthy: idempotent operations, honest measurement, graceful degradation, and a healthy distrust of your own benchmarks. The interesting work isn't choosing a model — it's making the system around it boring enough that you can sleep at night.",
      },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
