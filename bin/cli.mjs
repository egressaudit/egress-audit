#!/usr/bin/env node
import readline from 'node:readline';

const VERSION = '0.4.0';
const ENDPOINT = (process.env.EGRESSAUDIT_MCP_URL || 'https://egressaudit.dev/mcp/http').trim();

const args = process.argv.slice(2);
if (args.includes('--version') || args.includes('-v')) {
  process.stdout.write(`${VERSION}\n`);
  process.exit(0);
}
if (args.includes('--help') || args.includes('-h')) {
  process.stdout.write(
    `@egressaudit/mcp v${VERSION}\n` +
      `Zero-dependency MCP stdio bridge to ${ENDPOINT}\n` +
      `Override endpoint via EGRESSAUDIT_MCP_URL env var.\n`
  );
  process.exit(0);
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

let queue = Promise.resolve();

async function handleLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return;
  let msg;
  try {
    msg = JSON.parse(trimmed);
  } catch {
    process.stdout.write(
      JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }) + '\n'
    );
    return;
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'User-Agent': `@egressaudit/mcp/${VERSION}`,
      },
      body: JSON.stringify(msg),
      signal: AbortSignal.timeout(15_000),
    });

    if (res.status === 202 || res.status === 204) return;
    const text = await res.text();
    if (!text.trim()) return;
    process.stdout.write(text.replace(/\r?\n/g, ' ').trim() + '\n');
  } catch (err) {
    if (msg && msg.id !== undefined) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: '2.0',
          id: msg.id,
          error: { code: -32000, message: `Upstream MCP error (${ENDPOINT}): ${String(err)}` },
        }) + '\n'
      );
    }
  }
}

rl.on('line', (line) => {
  queue = queue.then(() => handleLine(line));
});
