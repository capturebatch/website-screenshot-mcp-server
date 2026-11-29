# capturebatch-mcp

Stdio launcher for the hosted [CaptureBatch](https://capturebatch.com) MCP server: screenshots of many web pages at once (desktop and mobile, full page or viewport, PNG or PDF), saved lists captured daily, weekly or monthly, a ZIP per run and a dated history of every page for 12 months.

Most clients (Claude, ChatGPT, Cursor, VS Code, Claude Code) connect to the remote server directly at `https://mcp.capturebatch.com/mcp`; see the [docs](https://capturebatch.com/docs). Use this package only for clients that run local stdio servers. It starts [`mcp-remote`](https://www.npmjs.com/package/mcp-remote) against the hosted server, and the first run opens your browser to sign in with OAuth.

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

Needs Node.js 20 or later and a CaptureBatch account: free for 50 captures a month with no card, or $15 a month for 2,000 captures after a 7-day free trial that needs a card (the card is charged when the trial ends unless you cancel from Billing in your account).

Source: https://github.com/capturebatch/website-screenshot-mcp-server/tree/main/npm. Support: hello@capturebatch.com.
