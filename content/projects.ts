import type { Project } from "./types";

// Order here is display order. Each project also gets a page at /projects/<slug>.
export const projects: Project[] = [
  {
    slug: "distributed-ml-platform",
    title: "Distributed ML Platform",
    summary:
      "An event-driven platform that ingests, validates, and transforms raw datasets into analytics-ready features, then serves models for online and batch inference.",
    tech: ["Go", "Kafka", "PostgreSQL", "MinIO", "Feast", "MLflow", "Docker"],
    metrics: [
      { value: "< 5 min", label: "end-to-end file processing" },
      { value: "< 10 ms", label: "p99 online feature retrieval" },
      { value: "< 50 ms", label: "p99 inference @ 100 rps" },
    ],
    highlights: [
      "Built a distributed machine learning platform that ingests, validates, and transforms raw datasets into analytics-ready features through event-driven processing pipelines, achieving end-to-end file processing latency of under 5 minutes.",
      "Architected fault-tolerant data workflows using Kafka, object storage, and PostgreSQL state tracking, providing idempotent processing, automatic recovery, and zero data loss under any single-component failure.",
      "Developed scalable feature engineering services that generate and publish reusable features to a centralized feature store, supporting online feature retrieval with p99 latency below 10 ms.",
      "Integrated model lifecycle tooling including experiment tracking, model registry, and containerized inference services supporting online and batch predictions with p99 inference latency below 50 ms at 100 requests per second.",
      "Built monitoring systems for pipeline health, data quality validation, model performance metrics, and automated drift detection across production workloads.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/benjamin10ks/distributed-ml-data-pipeline" },
    ],
    featured: true,
  },
  {
    slug: "distributed-kv-store",
    title: "Distributed Key-Value Store",
    summary:
      "A consensus-based key-value store implementing Raft from scratch — leader election, log replication, and crash recovery across a 3-node cluster.",
    tech: ["Go", "Raft", "REST"],
    metrics: [
      { value: "Linearizable", label: "quorum-acknowledged writes" },
      { value: "3-node", label: "fault-tolerant cluster" },
    ],
    highlights: [
      "Built a consensus-based key-value store in Go implementing the Raft algorithm from scratch, including leader election, log replication, and fault recovery across a 3-node cluster.",
      "Designed a write path that guarantees linearizable consistency — a write is only confirmed to the client after a quorum of nodes acknowledges it, preventing split-brain under network partitions.",
      "Implemented persistent Raft log and vote state to disk, enabling crashed nodes to replay and rejoin the cluster without external coordination.",
      "Exposed a REST API where followers automatically redirect clients to the current leader, with internal node-to-node endpoints for heartbeats, vote requests, and log replication.",
      "Validated failure scenarios including leader crashes, follower restarts, and network partition recovery through manual and scripted testing.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/benjamin10ks/distributed-kv" }],
    featured: true,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
