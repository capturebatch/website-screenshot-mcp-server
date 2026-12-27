# Installing the CaptureBatch MCP server

CaptureBatch is a hosted MCP server. There is nothing to clone, build or run locally, and no API key to copy.

## 1. Add the server

In Cline, run this command in a terminal:

```bash
cline mcp add capturebatch https://mcp.capturebatch.com/mcp --transport streamableHttp --yes
```

Or add this entry to the MCP settings file (in the Cline extension: MCP Servers, then Remote Servers, or edit `cline_mcp_settings.json`):

```json
{
  "mcpServers": {
    "capturebatch": {
      "type": "streamableHttp",
      "url": "https://mcp.capturebatch.com/mcp"
    }
  }
}
```

Other clients that support remote MCP servers use the same URL: `https://mcp.capturebatch.com/mcp` (Streamable HTTP).

## 2. Sign in

The server uses OAuth 2.1 with PKCE. When the client first connects it asks you to authorize the server and opens a browser window at `https://app.capturebatch.com`. Sign in or create a free account (50 captures a month, no card), then allow the connection. The client stores the token; nothing needs to be pasted into the settings file.

## 3. Check it works

Ask: "Check my CaptureBatch account status." Then ask: "Take a desktop screenshot of https://example.com with CaptureBatch and give me the link."

The full tool list is in [README.md](README.md). Documentation: https://capturebatch.com/docs?ref=github-readme. Support: hello@capturebatch.com.
