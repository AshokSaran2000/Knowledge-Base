// src/data/mockData.js
// All mock/static data used across the app

export const SIDEBAR_MENU = [
  {
    section: "MY PROJECTS",
    items: [
      { id: "agents",       label: "Agents",         icon: "bi-briefcase" },
      { id: "ai-models",    label: "AI Models",      icon: "bi-robot" },
      { id: "library",      label: "Library",        icon: "bi-columns-gap" },
    ],
  },
  {
    section: "ORCHESTRATOR",
    items: [
      { id: "published",    label: "Published",      icon: "bi-bag" },
      { id: "machines",     label: "Machines",       icon: "bi-display" },
      { id: "queues",       label: "Queues",         icon: "bi-list-task" },
      { id: "triggers",     label: "Triggers",       icon: "bi-lightning-charge" },
      { id: "jobs",         label: "Jobs",           icon: "bi-person-badge" },
      { id: "executions",   label: "Executions",     icon: "bi-display" },
      { id: "vault",        label: "Vault",          icon: "bi-shield" },
      { id: "knowledge",    label: "Knowledge Base", icon: "bi-book" },
      { id: "key-store",    label: "Key Store",      icon: "bi-bar-chart-steps" },
    ],
  },
  {
    section: "ADMIN",
    items: [
      { id: "tenant",       label: "Tenant",         icon: "bi-person-square" },
      { id: "integrations", label: "Integrations",   icon: "bi-globe" },
    ],
  },
];

export const KNOWLEDGE_BASE_CARDS = [
  {
    id: 1,
    title: "Test",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    createdOn: "14/07/2025",
  },
  {
    id: 2,
    title: "Test",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    createdOn: "14/07/2025",
  },
  {
    id: 3,
    title: "Test",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    createdOn: "14/07/2025",
  },
  {
    id: 4,
    title: "Test",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    createdOn: "14/07/2025",
  },
  {
    id: 5,
    title: "Test",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    createdOn: "14/07/2025",
  },
  {
    id: 6,
    title: "Test",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    createdOn: "14/07/2025",
  },
];

export const VECTOR_STORE_OPTIONS = ["Qdrant", "Pinecone", "Weaviate", "Chroma"];

export const LLM_EMBEDDING_OPTIONS = [
  "text-embedding-ada-002",
  "text-embedding-3-small",
  "text-embedding-3-large",
];
