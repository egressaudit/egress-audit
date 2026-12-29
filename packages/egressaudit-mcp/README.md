# @egressaudit/mcp

Model Context Protocol (MCP) server for **EgressAudit** — independent residential proxy cost estimation (`GB_1000` with TLS, session warmup, and WAF retry loss), daily 00:00 UTC multi-region pool telemetry, and self-hosted KVM VPS sizing.

## Zero-Install Remote HTTP MCP
```json
{
  "mcpServers": {
    "egressaudit": {
      "url": "https://egressaudit.dev/mcp/http"
    }
  }
}
```

## Tools
- `calculate_proxy_cost` — real monthly spend, `$/1k` clean pages, and checkout floors across residential pools.
- `get_live_pool_health` — EU-Central Clean 200%, Soft-Captcha%, Unique IP ratio, and median/p95 TTFB.
- `recommend_selfhosted_vps` — match n8n, Playwright, Scrapy, or AmneziaWG stacks to No-KYC / USDT KVM NVMe VPS plans.

Open CC BY 4.0 dataset: `https://egressaudit.dev/datasets/benchmarks.json`
