export const INSIGHT_CATEGORIES = [
  "All",
  "AI & ML",
  "Software Engineering",
  "IoT",
  "Emerging Technologies",
  "Digital Transformation",
];

export const INSIGHTS_ARTICLES = [
  {
    slug: "production-rag-architectures-enterprise-ai",
    title: "Designing Production RAG Architectures for Enterprise Knowledge Systems",
    category: "AI & ML",
    publishedAt: "December 4, 2026",
    isoDate: "2026-12-04",
    readTime: "7 min read",
    featured: true,
    image: "/images/insights/rag-enterprise-ai.jpg",
    author: {
      name: "OneTouch AI Engineering",
      role: "Applied Intelligence Team",
    },
    tags: ["RAG", "Vector Search", "LLMs", "Enterprise AI"],
    excerpt:
      "How hybrid retrieval, semantic chunking, and deterministic evaluation pipelines turn experimental LLM prototypes into reliable enterprise systems.",
    keyTakeaways: [
      "Combine dense vector embeddings with BM25 keyword scoring to eliminate domain-jargon blind spots.",
      "Enforce document-level access control before context assembly rather than filtering after generation.",
      "Measure retrieval precision and groundedness continuously with automated regression datasets.",
    ],
    sections: [
      {
        heading: "Why Naive Vector Search Breaks in Production",
        paragraphs: [
          "Most early Retrieval-Augmented Generation (RAG) prototypes start with fixed-size text splitting and a single vector index. While that works for small demos, enterprise knowledge bases contain structured tables, SKU codes, policy versions, and domain-specific acronyms that pure semantic similarity often misses.",
          "In production deployments, retrieval quality—not model size—is the primary determinant of answer accuracy. If the wrong paragraph enters the context window, even the strongest frontier model will hallucinate or hedge.",
        ],
      },
      {
        heading: "Hybrid Retrieval & Reranking Pipelines",
        paragraphs: [
          "A resilient architecture pairs dense embeddings with lexical BM25 search via Reciprocal Rank Fusion (RRF), followed by a lightweight cross-encoder reranker. This two-stage funnel preserves exact identifier matches while still capturing conceptual intent.",
          "Metadata filtering by department, effective date, and user role happens directly inside the query layer so stale or unauthorized records never reach the prompt.",
        ],
        quote:
          "Great enterprise AI feels boringly predictable: every answer cites its source, respects permissions, and degrades gracefully when confidence is low.",
      },
      {
        heading: "Continuous Evaluation & Observability",
        paragraphs: [
          "Before shipping prompt or embedding updates, teams should run an automated evaluation suite tracking context recall, citation faithfulness, and p95 latency. Logging retrieval scores alongside user feedback turns every support interaction into a measurable quality signal.",
        ],
      },
    ],
  },
  {
    slug: "edge-to-cloud-iot-telemetry-mqtt-nodemcu",
    title: "Building Resilient Edge-to-Cloud IoT Telemetry with MQTT & ESP32",
    category: "IoT",
    publishedAt: "November 22, 2026",
    isoDate: "2026-11-22",
    readTime: "6 min read",
    featured: true,
    image: "/images/insights/iot-mqtt-esp32.jpg",
    author: {
      name: "OneTouch Embedded Systems",
      role: "IoT & Hardware Architecture",
    },
    tags: ["MQTT", "ESP32", "Edge Computing", "Telemetry"],
    excerpt:
      "Practical patterns for offline buffering, TLS provisioning, and real-time fleet health monitoring across distributed industrial and agricultural sensors.",
    keyTakeaways: [
      "Design firmware for intermittent cellular and Wi-Fi connectivity using ring-buffer persistence.",
      "Use QoS 1 with idempotent message IDs to prevent duplicate state transitions on reconnect.",
      "Separate high-frequency sensor streams from critical command-and-control topics.",
    ],
    sections: [
      {
        heading: "Designing for Unreliable Field Connectivity",
        paragraphs: [
          "Field hardware rarely enjoys datacenter-grade networking. Smart perimeter fences, greenhouse controllers, and fleet trackers routinely experience packet loss, power brownouts, and cellular handoffs.",
          "By storing timestamped readings in non-volatile flash memory and flushing batches once MQTT connectivity is restored, devices guarantee zero telemetry loss during transient outages.",
        ],
      },
      {
        heading: "Topic Hierarchies & Security at Scale",
        paragraphs: [
          "Clean topic namespaces—such as fleet/{tenant}/{deviceId}/telemetry and fleet/{tenant}/{deviceId}/cmd—allow brokers to enforce fine-grained ACLs per device certificate. Mutual TLS ensures rogue nodes cannot inject spoofed alerts.",
        ],
      },
      {
        heading: "Real-Time Dashboards & Predictive Alerts",
        paragraphs: [
          "Once telemetry lands in a time-series store, lightweight stream processors detect voltage anomalies, temperature drift, or missed heartbeats within seconds, alerting operators before hardware failures impact operations.",
        ],
      },
    ],
  },
  {
    slug: "modular-monoliths-vs-microservices-scaling-saas",
    title: "Modular Monoliths vs. Microservices: Choosing the Right Architecture",
    category: "Software Engineering",
    publishedAt: "November 10, 2026",
    isoDate: "2026-11-10",
    readTime: "5 min read",
    featured: false,
    image: "/images/insights/modular-architecture.jpg",
    author: {
      name: "OneTouch Platform Team",
      role: "Core Software Engineering",
    },
    tags: ["Architecture", "Node.js", "TypeScript", "Scalability"],
    excerpt:
      "Why strict domain boundaries inside a single deployable unit often outperform premature distributed systems for growing product teams.",
    keyTakeaways: [
      "Enforce module boundaries at the compiler and lint level before splitting network boundaries.",
      "Avoid distributed transactions unless independent scaling or compliance isolation genuinely demands them.",
      "Extract services only when team ownership or workload profiles clearly diverge.",
    ],
    sections: [
      {
        heading: "The Hidden Tax of Premature Distribution",
        paragraphs: [
          "Splitting a young product into a dozen microservices introduces network latency, distributed tracing overhead, schema versioning friction, and complex local development setups—often before product-market fit is even settled.",
          "A well-structured modular monolith delivers clean domain separation with in-process function calls, atomic database transactions, and a single CI/CD pipeline.",
        ],
      },
      {
        heading: "Designing Clean Extraction Seams",
        paragraphs: [
          "Each module exposes an explicit public interface and owns its own database tables without cross-module joins. When a heavy workload—such as PDF rendering, SMS dispatch, or ML inference—needs independent scaling, it can be extracted cleanly with minimal refactoring.",
        ],
      },
    ],
  },
  {
    slug: "legacy-erp-modernization-zero-downtime-migration",
    title: "Zero-Downtime Legacy Modernization: Migrating Core ERP Workflows",
    category: "Digital Transformation",
    publishedAt: "October 28, 2026",
    isoDate: "2026-10-28",
    readTime: "8 min read",
    featured: false,
    image: "/images/insights/erp-modernization.jpg",
    author: {
      name: "OneTouch Enterprise Delivery",
      role: "Digital Transformation Practice",
    },
    tags: ["ERP", "Strangler Fig", "Cloud Migration", "FinTech"],
    excerpt:
      "A step-by-step playbook for replacing brittle desktop and legacy web systems using the Strangler Fig pattern without halting daily operations.",
    keyTakeaways: [
      "Replace high-pain workflows incrementally behind a unified API gateway.",
      "Run shadow writes and automated reconciliation checks before cutting over financial ledgers.",
      "Pair technical rollouts with role-based training so teams adopt new tools effortlessly.",
    ],
    sections: [
      {
        heading: "Why Big-Bang Rewrites Stall",
        paragraphs: [
          "Attempting to freeze business requirements for 12 months while rebuilding an entire ERP or microfinance platform from scratch almost always leads to scope creep and risky cutovers.",
          "Instead, the Strangler Fig pattern routes specific capabilities—such as invoicing, inventory sync, or mobile field collection—to modern cloud services one slice at a time.",
        ],
      },
      {
        heading: "Data Integrity During Dual-Run Phases",
        paragraphs: [
          "During transition windows, event-driven sync workers keep legacy and modern schemas consistent while automated parity jobs verify totals down to the cent. Stakeholders gain immediate value in weeks rather than waiting a year.",
        ],
      },
    ],
  },
  {
    slug: "spatial-computing-digital-twins-industrial-operations",
    title: "Digital Twins & Spatial Telemetry in Connected Operations",
    category: "Emerging Technologies",
    publishedAt: "October 14, 2026",
    isoDate: "2026-10-14",
    readTime: "6 min read",
    featured: false,
    image: "/images/insights/digital-twins.jpg",
    author: {
      name: "OneTouch Innovation Lab",
      role: "R&D & Emerging Tech",
    },
    tags: ["Digital Twins", "WebGL", "Real-Time", "Industry 4.0"],
    excerpt:
      "How live sensor feeds, 3D browser visualization, and simulation models help operations teams spot bottlenecks before they happen.",
    keyTakeaways: [
      "Digital twins unify physical asset state, historical maintenance logs, and live telemetry in one view.",
      "Modern browser APIs and WebSockets make interactive 3D monitoring accessible without specialized workstations.",
      "What-if simulations let managers test routing or load changes safely before applying them to live equipment.",
    ],
    sections: [
      {
        heading: "From Static Dashboards to Live Operational Models",
        paragraphs: [
          "Traditional dashboards show isolated charts. A digital twin maps those metrics directly onto a live spatial representation of a warehouse, fleet corridor, or agricultural estate—making anomalies immediately intuitive.",
        ],
      },
      {
        heading: "Closing the Loop with Automated Actions",
        paragraphs: [
          "When paired with threshold rules and anomaly detection, operators can trigger automated valve adjustments, dispatch maintenance crews, or reroute vehicles directly from the twin interface.",
        ],
      },
    ],
  },
  {
    slug: "offline-first-flutter-apps-field-operations",
    title: "Engineering Offline-First Mobile Apps for High-Reliability Field Teams",
    category: "Software Engineering",
    publishedAt: "September 29, 2026",
    isoDate: "2026-09-29",
    readTime: "5 min read",
    featured: false,
    image: "/images/insights/offline-mobile-app.jpg",
    author: {
      name: "OneTouch Mobile Studio",
      role: "Cross-Platform Engineering",
    },
    tags: ["Flutter", "Offline-First", "SQLite", "Sync Engine"],
    excerpt:
      "Architectural patterns for local-first storage, conflict resolution, and optimistic UI updates in logistics and microfinance mobile apps.",
    keyTakeaways: [
      "Treat local SQLite as the single source of truth for UI rendering so screens never block on network calls.",
      "Model mutations as append-only sync queues with deterministic conflict resolution.",
      "Surface clear sync status indicators so field agents always trust what has been uploaded.",
    ],
    sections: [
      {
        heading: "Local-First Speed & Reliability",
        paragraphs: [
          "Field agents working in rural routes or basement warehouses cannot afford spinner-locked forms. Writing every action to an encrypted local store first makes interactions instantaneous and resilient.",
        ],
      },
      {
        heading: "Predictable Background Synchronization",
        paragraphs: [
          "A background sync worker batches pending mutations whenever connectivity returns, using server timestamps and version vectors to resolve concurrent edits cleanly.",
        ],
      },
    ],
  },
  {
    slug: "predictive-maintenance-tinyml-edge-sensors",
    title: "TinyML at the Edge: Predictive Maintenance on Low-Power Microcontrollers",
    category: "AI & ML",
    publishedAt: "September 12, 2026",
    isoDate: "2026-09-12",
    readTime: "6 min read",
    featured: false,
    image: "/images/insights/tinyml-edge-sensors.jpg",
    author: {
      name: "OneTouch AI Engineering",
      role: "Edge AI & Embedded Team",
    },
    tags: ["TinyML", "Anomaly Detection", "Edge AI", "Sensors"],
    excerpt:
      "Running quantized anomaly detection models directly on microcontroller hardware to cut bandwidth costs and detect faults in milliseconds.",
    keyTakeaways: [
      "Quantizing models to INT8 shrinks memory footprints by up to 4x with minimal accuracy loss.",
      "Local inference lets devices transmit only anomaly events instead of raw high-frequency vibration streams.",
      "OTA firmware pipelines keep edge models continuously updated as new failure modes are discovered.",
    ],
    sections: [
      {
        heading: "Why Inference Belongs Near the Sensor",
        paragraphs: [
          "Streaming raw accelerometer or current-draw waveforms to the cloud drains batteries and saturates cellular links. Running compact spectral classifiers on-device reduces transmission volume by over 90%.",
        ],
      },
      {
        heading: "Safe Over-the-Air Model Updates",
        paragraphs: [
          "Signed dual-partition OTA updates allow engineering teams to deploy refined models to hundreds of deployed nodes with automatic rollback if health checks fail.",
        ],
      },
    ],
  },
  {
    slug: "real-time-fleet-dispatch-digital-logistics",
    title: "Transforming Regional Logistics with Real-Time GPS & Automated Dispatch",
    category: "Digital Transformation",
    publishedAt: "August 26, 2026",
    isoDate: "2026-08-26",
    readTime: "5 min read",
    featured: false,
    image: "/images/insights/fleet-dispatch-gps.jpg",
    author: {
      name: "OneTouch Enterprise Delivery",
      role: "Logistics & Mobility Systems",
    },
    tags: ["GPS Tracking", "Dispatch", "Automation", "Cloud"],
    excerpt:
      "How unified driver apps, live geofencing, and automated customer notifications eliminate manual coordination bottlenecks.",
    keyTakeaways: [
      "Live ETA calculation and geofence triggers cut dispatch phone calls dramatically.",
      "Automated SMS and push notifications build end-customer trust without extra staff effort.",
      "Route-level analytics reveal idle time, fuel waste, and delivery SLA trends.",
    ],
    sections: [
      {
        heading: "Replacing Spreadsheets & Radio Calls",
        paragraphs: [
          "Growing transport fleets quickly outgrow manual spreadsheets and ad-hoc messaging. Centralizing vehicle telemetry, proof-of-delivery photos, and trip ledgers into one platform gives dispatchers complete visibility.",
        ],
      },
      {
        heading: "Measurable Operational Gains",
        paragraphs: [
          "By combining route optimization with automated milestone alerts, organizations routinely see faster turnaround times and higher on-time delivery rates within the first quarter of deployment.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug) {
  return INSIGHTS_ARTICLES.find((article) => article.slug === slug);
}

export function getRelatedArticles(currentSlug, category, limit = 3) {
  const sameCategory = INSIGHTS_ARTICLES.filter(
    (a) => a.slug !== currentSlug && a.category === category
  );
  const others = INSIGHTS_ARTICLES.filter(
    (a) => a.slug !== currentSlug && a.category !== category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
