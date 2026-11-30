import type { Experience } from "./types";

// Most recent first.
export const experience: Experience[] = [
  {
    role: "Service Operations Technician",
    company: "Zoot Enterprise",
    location: "Bozeman, MT",
    start: "May 2026",
    highlights: [
      "Monitored and maintained enterprise financial systems supporting production workloads, ensuring platform reliability through real-time observability and incident response processes.",
      "Automated operational workflows through scripting and tooling, reducing manual intervention and improving support team productivity.",
      "Performed root cause analysis on production incidents by analyzing logs, system metrics, and application behavior to identify and resolve service-impacting issues.",
      "Collaborated with software engineers, infrastructure teams, and subject matter experts to diagnose complex distributed-system failures and coordinate remediation efforts.",
      "Created and maintained technical documentation, operational procedures, and troubleshooting resources to improve system supportability and knowledge transfer.",
    ],
    tags: ["Observability", "Incident Response", "Kibana", "Kubernetes", "Bash"],
  },
];
