export interface McpSimulation {
  key: "context" | "supersede" | "search" | "batch";
  label: string;
  title: string;
  badge: string;
  targetNode: string;
  pathCoords: { x: number; y: number }[];
  payload: string;
}

export interface McpToolItem {
  name: string;
  cat: "context" | "write" | "temporal" | "hygiene";
  desc: string;
}

export interface LifecycleStep {
  stepLabel: string;
  file: string;
  shortTitle: string;
  shortDesc: string;
  panelTitle: string;
  progressX: number;
  code: string;
  note: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export const MCP_SIMULATIONS: McpSimulation[] = [
  {
    key: "context",
    label: "memory_project_context",
    title: "MCP Request -> memory_project_context",
    badge: "200 OK • SQLite Tree",
    targetNode: "#node-vault",
    pathCoords: [
      { x: 92, y: 160 },
      { x: 250, y: 160 },
      { x: 380, y: 78 },
    ],
    payload: `{
  "jsonrpc": "2.0",
  "method": "tools/call",
  "params": {
    "name": "memory_project_context",
    "arguments": { "group_id": "rustgraph" }
  }
}`,
  },
  {
    key: "supersede",
    label: "memory_supersede",
    title: "MCP Request -> memory_supersede (Bitemporal)",
    badge: "200 OK • History Kept",
    targetNode: "#node-decision-now",
    pathCoords: [
      { x: 92, y: 160 },
      { x: 250, y: 160 },
      { x: 405, y: 162 },
    ],
    payload: `{
  "jsonrpc": "2.0",
  "method": "tools/call",
  "params": {
    "name": "memory_supersede",
    "arguments": {
      "edge_id": "edge_search_01",
      "new_fact": "Hybrid FTS5 + Ollama nomic-embed-text"
    }
  }
}`,
  },
  {
    key: "search",
    label: "memory_meaning_search",
    title: "MCP Request -> memory_meaning_search",
    badge: "200 OK • FTS5 + Vectors",
    targetNode: "#node-feature",
    pathCoords: [
      { x: 92, y: 160 },
      { x: 250, y: 160 },
      { x: 380, y: 78 },
      { x: 515, y: 62 },
    ],
    payload: `{
  "jsonrpc": "2.0",
  "method": "tools/call",
  "params": {
    "name": "memory_meaning_search",
    "arguments": {
      "query": "token authentication",
      "also": ["blake3", "bearer", "hash-token"]
    }
  }
}`,
  },
  {
    key: "batch",
    label: "memory_batch",
    title: "MCP Request -> memory_batch (Atomic Transaction)",
    badge: "200 OK • All-or-Nothing",
    targetNode: "#node-bug",
    pathCoords: [
      { x: 92, y: 160 },
      { x: 250, y: 160 },
      { x: 405, y: 162 },
      { x: 525, y: 180 },
    ],
    payload: `{
  "jsonrpc": "2.0",
  "method": "tools/call",
  "params": {
    "name": "memory_batch",
    "arguments": {
      "operations": [
        { "tool": "memory_close_item", "id": "bug_14" },
        { "tool": "memory_ingest", "episode": "Session #42" }
      ]
    }
  }
}`,
  },
];

export const LIFECYCLE_STEPS: LifecycleStep[] = [
  {
    stepLabel: "01 • SESSION START",
    file: "scripts/memory_context.py",
    shortTitle: "Auto-Inject Project Brief",
    shortDesc:
      "Matches your folder to a project group and injects per-module open bugs, todos, tests, the 8 newest decisions, and the last 3 sessions.",
    panelTitle: "Session Start -> Context Injection",
    progressX: 170,
    code: `# Triggered automatically on new Claude Code / Cursor session
1. Resolve workspace folder -> project group ("rustgraph")
2. Fetch memory_project_context(group_id="rustgraph")
3. Inject compact brief into system context:
   - Per-module open bugs, todos & tests (with Unsorted fallback)
   - 8 newest architectural decisions (valid_now)
   - Every module & feature status
   - Last 3 session episodes`,
    note: "Graph schema: project -> has_module -> module -> has_feature -> feature -> status (with dates)",
  },
  {
    stepLabel: "02 • DURING CODING",
    file: "scripts/rustgraph_local.py",
    shortTitle: "Local MCP Proxy & Meaning Search",
    shortDesc:
      "Forwards MCP calls to your vault, fills project group IDs automatically, and pairs AI related words with optional Ollama vectors.",
    panelTitle: "Live Coding -> Local MCP Proxy & Meaning Search",
    progressX: 330,
    code: `# Active while Cursor or Claude Code edits your repo
POST http://127.0.0.1:8080/mcp  (Authorization: Bearer <token>)
- Automatically tags new items with the active project group
- Combines SQLite FTS5 keyword search with AI-generated related words
- Optionally blends local Ollama (nomic-embed-text) vector similarity`,
    note: "Works with zero server-side LLMs (llm_enabled is always false on /v1/health).",
  },
  {
    stepLabel: "03 • SESSION STOP HOOK",
    file: "scripts/memory_reminder.py",
    shortTitle: "Structured FACTS: Capture Only",
    shortDesc:
      "If project files changed, prompts once for concise FACTS: lines (with optional module=, feature=, project= fields) and never blocks if the vault is down.",
    panelTitle: "Session Stop -> Structured FACTS: Reminder",
    progressX: 495,
    code: `# Triggered once before the AI finishes if project files were modified
FACTS:
decision | auth-hash | module=api | Store only blake3 digests in auth.token_blake3_hex
test     | hook-suite| module=scripts | Verified FACTS parser & vault-down bypass
todo     | mcp-docs  | feature=docs | Document allow_secret flag on write tools`,
    note: "Stores only concise FACTS: lines—never raw transcripts, ignores scratchpad edits, and never calls a second LLM.",
  },
];

export const MCP_TOOLS: McpToolItem[] = [
  { name: "memory_project_context", cat: "context", desc: "Entry point: returns the full project tree with current facts and edge IDs, or historical state via as_of." },
  { name: "memory_meaning_search", cat: "context", desc: "PC-side semantic search blending AI-supplied related words with optional local Ollama vector similarity." },
  { name: "memory_search", cat: "context", desc: "Keyword and prefix FTS5 search with related terms (also), vector similarity, and include_ended history." },
  { name: "memory_get_entity", cat: "context", desc: "Read full details and active attributes for a single entity in the knowledge graph." },
  { name: "memory_timeline", cat: "context", desc: "Inspect the complete chronological history of facts and status transitions for any entity." },
  { name: "memory_get_episode", cat: "context", desc: "Retrieve a saved coding session note (episode) linked to a project group." },
  { name: "memory_changes_since", cat: "context", desc: "List everything added, ended, or modified in a project since a specific date." },
  { name: "memory_export", cat: "context", desc: "Export every entity and edge ID in a project group for backup or migration." },
  { name: "memory_batch", cat: "write", desc: "Execute multiple graph writes in a single atomic SQLite transaction (all or nothing)." },
  { name: "memory_add_module", cat: "write", desc: "Register a new codebase module under the active project in one MCP call." },
  { name: "memory_add_feature", cat: "write", desc: "Attach a feature with its current status and timestamp to a project module." },
  { name: "memory_add_item", cat: "write", desc: "Record a todo, bug, architectural decision, or test result, optionally scoped to module_id or feature_id." },
  { name: "memory_upsert_entity", cat: "write", desc: "Create or update a graph entity node with normalized naming." },
  { name: "memory_upsert_edge", cat: "write", desc: "Create or update a typed relationship edge between two entities." },
  { name: "memory_ingest", cat: "write", desc: "Store a structured session note as an episode in the vault." },
  { name: "memory_suggest", cat: "write", desc: "Rule-based parser that proposes entities, facts, todos, bugs, and decisions from raw notes without writing." },
  { name: "memory_supersede", cat: "temporal", desc: "Replace an outdated fact while preserving the previous version as historical truth." },
  { name: "memory_invalidate", cat: "temporal", desc: "Mark a fact as ended with a timestamp without deleting its audit trail." },
  { name: "memory_set_status", cat: "temporal", desc: "Update a feature status while keeping full historical state transitions." },
  { name: "memory_close_item", cat: "temporal", desc: "Close a todo or bug along with its resolution outcome." },
  { name: "memory_confirm", cat: "temporal", desc: "Re-confirm that existing facts, todos, or bugs are still true and current." },
  { name: "memory_cleanup_report", cat: "hygiene", desc: "Audit duplicates, look-alikes, conflicting facts, orphan nodes, and items unconfirmed for 14+ days." },
  { name: "memory_merge", cat: "hygiene", desc: "Merge two duplicate entities into a single canonical node." },
  { name: "memory_undo_merge", cat: "hygiene", desc: "Safely reverse a previous entity merge if needed." },
  { name: "memory_link_folder", cat: "hygiene", desc: "Bind a local PC directory to a specific RustGraph project group ID." },
  { name: "memory_list_groups", cat: "hygiene", desc: "List accessible project groups with node and edge counts (plus memory_move_to_group)." },
  { name: "memory_embed_sync", cat: "hygiene", desc: "Sync pending local Ollama embeddings via memory_embeddings_pending and memory_embeddings_upsert." },
];

export const QUICKSTART_TABS = {
  local: {
    label: "1. Local Rust Binary",
    desc: "Clone the repo and launch the RustGraph vault on localhost:8080 with an embedded graph UI at /ui.",
    code: `git clone https://github.com/vishvajeet2012/RustGraph.git
cd RustGraph
cargo run -p rustgraph -- serve --config config/default.toml --db rustgraph.sqlite

# Open the embedded force-directed graph dashboard:
# http://127.0.0.1:8080/ui`,
  },
  ide: {
    label: "2. Cursor & Claude Code",
    desc: "Install the rustgraph MCP server and automatic hooks globally for Claude Code and Cursor (requires Python 3, zero extra packages).",
    code: `# Option A (Windows 1-Click):
setup-memory.bat

# Option B (Cross-platform Python installer):
python scripts/install_user.py

# Restart VS Code / Cursor and start a new Claude Code chat.
# Cursor automatically detects .cursor/mcp.json in the repo.`,
  },
  auth: {
    label: "3. Auth & Optional Ollama",
    desc: "Generate a blake3 token digest for config/default.toml and optionally enable local vector embeddings with Ollama.",
    code: `# Generate blake3 token hash for auth.token_blake3_hex:
printf '%s' "$TOKEN" | rustgraph hash-token

# Optional: add local semantic vector similarity (no cloud API needed)
ollama pull nomic-embed-text`,
  },
};

export const FAQS: FaqItem[] = [
  {
    q: "What is RustGraph and how does it work with MCP?",
    a: "RustGraph is a self-hosted long-term memory vault for AI coding assistants like Cursor and Claude Code. It runs as one small Rust binary backed by SQLite and exposes 25+ Model Context Protocol (MCP) tools over POST /mcp so your assistant remembers modules, features, decisions, bugs, todos, and session episodes across chats.",
  },
  {
    q: "Does RustGraph require running an LLM on the server?",
    a: "No. RustGraph never runs an AI model on the server (llm_enabled is always false). Meaning search works immediately via SQLite FTS5 plus related words supplied by your coding assistant, and you can optionally pair it with local Ollama (nomic-embed-text) for vector similarity.",
  },
  {
    q: "How does bitemporal memory (as_of time travel) work?",
    a: "Every fact carries validity timestamps. When architecture or feature status changes, memory_supersede ends the old fact instead of deleting it and records the new one. Calling memory_project_context with an as_of date reconstructs what your codebase looked like months ago alongside what is true right now.",
  },
  {
    q: "What hardware do I need to self-host RustGraph?",
    a: "Minimum requirements are 1 CPU core, 128 MB free RAM, and 100 MB disk space for the single Rust binary, SQLite database, and 7 rolling backups. It listens on localhost and can be published over HTTPS behind any reverse proxy.",
  },
  {
    q: "How are multiple projects isolated from each other?",
    a: "Each project lives in its own group named after its folder (or mapped via memory_link_folder), while personal preferences live in the default group. Any valid group ID (a-z 0-9 . _ -) works automatically without server reconfiguration.",
  },
];
