# capturebatch-mcp

Stdio launcher for the hosted [CaptureBatch](https://capturebatch.com/?ref=npm-readme) MCP server: screenshots of many web pages at once (desktop and mobile, full-page or viewport PNGs, or A4 PDFs), saved lists captured daily, weekly or monthly, a ZIP per run and a dated history of every page for 12 months.

Most clients (Claude, ChatGPT, Cursor, VS Code, Claude Code) connect to the remote server directly at `https://mcp.capturebatch.com/mcp`; see the [docs](https://capturebatch.com/docs?ref=npm-readme). Use this package only for clients that run local stdio servers. It starts [`mcp-remote`](https://www.npmjs.com/package/mcp-remote) against the hosted server, and the first run opens your browser to sign in with OAuth.

```json
{
  "mcpServers": {
    "capturebatch": {
      "command": "npx",
      "args": ["-y", "capturebatch-mcp"]
    }
  }
}
```

Needs Node.js 20 or later and a CaptureBatch account. Start free with 50 captures a month and no card. The paid plan includes 2,000 captures for $29 a month plus any tax, charged at checkout when you subscribe and then monthly. Cancel anytime from Billing. No trial.

A batch or collection holds up to 200 public URLs on the paid plan or 100 on a free account. Each address and device uses one capture. A batch must fit the remaining monthly allowance.

Scheduled PNGs can trigger visual change emails. Use the web app to choose change-only email, compare runs side by side and download a two-run evidence pack. PDFs do not trigger change alerts.

Source: https://github.com/capturebatch/website-screenshot-mcp-server/tree/main/npm. Support: hello@capturebatch.com.
