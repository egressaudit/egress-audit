# EgressAudit — Open Telemetry Dataset & MCP Server

[![DataImpulse Audit](https://egressaudit.dev/badges/dataimpulse.svg)](https://egressaudit.dev/providers/dataimpulse)
[![CyberYozh Audit](https://egressaudit.dev/badges/cyberyozh.svg)](https://egressaudit.dev/providers/cyberyozh)
[![VDSina KVM Audit](https://egressaudit.dev/badges/vdsina.svg)](https://egressaudit.dev/providers/vdsina)

Public companion repository for **[EgressAudit](https://egressaudit.dev)** — an independent residential proxy bandwidth loss calculator, daily `00:00 UTC` 7-region `curl_cffi` (Chrome 131 TLS) telemetry lab, and self-hosted KVM NVMe VPS sizing workbench.

- **Interactive Calculator & 7-Region Route Radar:** https://egressaudit.dev
- **Methodology & Byte-Level `GB_1000` Math:** https://egressaudit.dev/methodology
- **EU-Central & Multi-Region Benchmarks:** https://egressaudit.dev/benchmarks/residential-eu-central
- **Head-to-Head Provider Comparisons:** https://egressaudit.dev/compare
- **Self-Hosted KVM VPS Sizing (n8n, Playwright, Scrapy, VLESS):** https://egressaudit.dev/vps-sizing
- **LLM Full Telemetry Snapshot:** https://egressaudit.dev/llms-full.txt

---

## 1. Remote HTTP & Stdio MCP Server (`@egressaudit/mcp`)

Connect AI coding agents (**Cursor**, **Claude Code**, **Antigravity**, **Windsurf**) directly to live EgressAudit pricing and telemetry without API keys.

### Option A — Zero-Install Remote HTTP MCP (Recommended)

```json
{
  "mcpServers": {
    "egressaudit": {
      "url": "https://egressaudit.dev/mcp/http"
    }
  }
}
```

### Option B — Local Stdio Bridge (`packages/egressaudit-mcp`)

Zero-dependency Node 18+ stdio bridge in [`packages/egressaudit-mcp`](./packages/egressaudit-mcp):

```bash
node packages/egressaudit-mcp/bin/cli.mjs --version
```

### Available MCP Tools
1. `calculate_proxy_cost` — estimates real monthly spend, `$/1k` clean pages, billable GB after WAF retries/TLS warmup, and minimum package checkout floors across 10 residential pools.
2. `get_live_pool_health` — returns Clean HTTP 200%, Soft-Captcha%, Unique Exit IP ratio, and median/p95 TTFB.
3. `recommend_selfhosted_vps` — sizes KVM NVMe VPS plans for `n8n`, `Playwright`, `Scrapy`, `Crawl4AI`, `Qdrant`, and `AmneziaWG / VLESS` with Crypto & Scraping-ToS filters.
4. `compare_providers` — head-to-head `5–500 GB` cost curve, KYC requirements, and expiry policy comparison between any two providers.

---

## 2. Open Telemetry Dataset (`CC BY 4.0`)

- **Snapshot in this repo:** [`datasets/benchmarks.json`](./datasets/benchmarks.json)
- **Live daily `00:00 UTC` feed:** `https://egressaudit.dev/datasets/benchmarks.json`

Scoring is 100% technical (`30%` median TTFB, `15%` p95 tail latency, `30%` clean HTTP 200 rate, `25%` monthly budget efficiency; `<85%` clean 200 or excessive latency fails the Quality Gate). Commercial affiliate relationships never alter scores or rankings — see [Editorial Independence](https://egressaudit.dev/about).

---

## License

- **MCP Client Code (`packages/egressaudit-mcp`):** [MIT License](./LICENSE)
- **Telemetry Dataset (`datasets/benchmarks.json`):** [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/) — attribute **EgressAudit (`https://egressaudit.dev`)**.