# EgressAudit MCP Server (`@egressaudit/mcp`) & Open Telemetry Dataset

[![egressaudit/egress-audit MCP server](https://glama.ai/mcp/servers/egressaudit/egress-audit/badges/score.svg)](https://glama.ai/mcp/servers/egressaudit/egress-audit)

Official **Model Context Protocol (MCP)** server and open `CC BY 4.0` benchmark dataset for **[EgressAudit](https://egressaudit.dev)** — independent residential proxy bandwidth cost estimation (`GB_1000` after TLS handshake overhead, session warmup, and WAF/JS-challenge retries), daily `00:00 UTC` 7-region route telemetry (`curl_cffi` Chrome 131 TLS), and self-hosted European KVM NVMe VPS sizing.

- **Interactive Calculator & Live Radar:** https://egressaudit.dev
- **MCP Endpoint & Integration Guide:** https://egressaudit.dev/mcp
- **Methodology & Byte Physics (`GB_1000`):** https://egressaudit.dev/methodology
- **Open Telemetry Dataset (`CC BY 4.0` JSON):** https://egressaudit.dev/datasets/benchmarks.json

---

## Quick Start (Zero API Key Required)

### Option A — Zero-Install Remote Streamable HTTP (Recommended)
Connect Claude Desktop, Cursor, Windsurf, VS Code Copilot, Cline, or any Streamable-HTTP MCP client directly:

```json
{
  "mcpServers": {
    "egressaudit": {
      "url": "https://egressaudit.dev/mcp/http"
    }
  }
}
```

### Option B — Local `npx` Stdio Bridge (No API Key, Zero Dependencies)
Runs locally over `stdio` (Node.js 18+) using zero npm dependencies:

```json
{
  "mcpServers": {
    "egressaudit": {
      "command": "npx",
      "args": ["-y", "github:egressaudit/egress-audit"]
    }
  }
}
```

### Option C — Docker (`stdio`)
```bash
docker build -t egressaudit-mcp .
docker run -i --rm egressaudit-mcp
```

---

## Available MCP Tools (4 Read-Only Tools)

| Tool | Description |
| :--- | :--- |
| `calculate_proxy_cost` | Compute byte-level residential proxy egress (`GB_1000`), `$/1k` clean pages, and monthly checkout floor across 15 scraping target profiles (Amazon, Google SERP, Shopify, Walmart, Wildberries, Ozon, Avito, Zillow, Booking, etc.) or custom payload KB, routed across **7 server origins** (`eu-central`, `us-east-1`, `us-west-2`, `ru-central1`, `ap-northeast-1`, `ap-south-1`, `sa-east-1`) and **9 exit countries**. |
| `get_live_pool_health` | Query daily `00:00 UTC` Clean HTTP 200%, Soft-Captcha%, Unique IP ratio, Gateway TCP handshake ms, and median/p95 TTFB across residential proxy pools and European KVM VPS Looking Glass endpoints. |
| `recommend_selfhosted_vps` | Match self-hosted stacks (`n8n-postgres-stack`, `playwright-10-headless`, `scrapy-redis-cluster`, `amnezia-wireguard-node`, `vless-xray-reality-node`, `crawl4ai-firecrawl-selfhosted`, `n8n-qdrant-ai-stack`) to European KVM NVMe VPS plans with crypto/No-ID filters and `1x / 2x / 4x` headroom scaling. |
| `compare_providers` | Head-to-head comparison of two residential proxy pools (with `5 GB – 500 GB` cost crossover curves) or two KVM VPS providers across `2 / 4 / 8 / 16 GB` RAM tiers. |

### Available MCP Resources
- `egressaudit://datasets/benchmarks.json` — Latest EU-Central residential proxy & KVM VPS telemetry snapshot (`CC BY 4.0`).
- `egressaudit://methodology` — Exact `GB_1000` byte-level formula, `0–100` technical score weights (`45%` TTFB, `30%` Clean 200%, `25%` monthly budget, `0%` affiliate bias), and adaptive Quality Gate thresholds.

---

## Try Online on Glama

You can inspect `@egressaudit/mcp` on **[Glama MCP Directory](https://glama.ai/mcp/servers/egressaudit/egress-audit)** before installing:
- Browse all 4 tools, input schemas, and check the server's quality score at https://glama.ai/mcp/servers/egressaudit/egress-audit
- Test tool calls interactively in your browser using the [Glama MCP Inspector](https://glama.ai/mcp/inspector)

---

## License
- **MCP Server Code (`bin/`, `packages/egressaudit-mcp/`):** MIT License
- **Benchmark Dataset (`datasets/benchmarks.json`):** Creative Commons Attribution 4.0 International (`CC BY 4.0`) — attribute `https://egressaudit.dev`.
