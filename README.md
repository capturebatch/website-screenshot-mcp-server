# Website screenshot MCP server: batch and scheduled screenshots from Claude, ChatGPT and Cursor

<img src="logo.png" alt="CaptureBatch" width="96" align="right">

[![CaptureBatch MCP connector](https://glama.ai/mcp/connectors/com.capturebatch/capturebatch/badges/score.svg)](https://glama.ai/mcp/connectors/com.capturebatch/capturebatch) [![mcptry](https://mcptry.com/badge/com.capturebatch/capturebatch)](https://mcptry.com/servers/com.capturebatch/capturebatch)

[![Install in VS Code](https://img.shields.io/badge/VS_Code-Install_CaptureBatch-0098FF?logo=visualstudiocode&logoColor=white)](https://insiders.vscode.dev/redirect/mcp/install?name=capturebatch&config=%7B%22type%22:%22http%22%2C%22url%22:%22https://mcp.capturebatch.com/mcp%22%7D) [![Install in Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=capturebatch&config=eyJ1cmwiOiJodHRwczovL21jcC5jYXB0dXJlYmF0Y2guY29tL21jcCJ9) [![Add to Kiro](https://kiro.dev/images/add-to-kiro.svg)](https://kiro.dev/launch/mcp/add?name=capturebatch&config=%7B%22url%22%3A%22https%3A%2F%2Fmcp.capturebatch.com%2Fmcp%22%7D)

**CaptureBatch is a hosted MCP server for website screenshots.** Connect it to Claude, ChatGPT, Cursor or any MCP client, then ask your assistant to screenshot a list of pages at once, save the list as a collection, capture it every day, week or month, and look back through a dated history of every page for 12 months.

Nothing to install, no API key and no code. Desktop and mobile, full page or viewport, PNG or PDF, and one ZIP per run.

**This repository and the plugins built from it are free (MIT). Using the server needs a CaptureBatch account:** a free plan of 50 captures a month with no card, or the paid plan at $15 a month after a 7-day trial that needs a card.

- **Server URL:** `https://mcp.capturebatch.com/mcp` (Streamable HTTP, OAuth 2.1 sign-in)
- **Website:** https://capturebatch.com
- **Docs:** https://capturebatch.com/docs
- **Support:** hello@capturebatch.com · https://capturebatch.com/support
- **Privacy policy:** https://capturebatch.com/privacy · **Terms:** https://capturebatch.com/terms
- **Claude directory:** https://claude.ai/directory/capturebatch
- **Glama:** https://glama.ai/mcp/connectors/com.capturebatch/capturebatch
- **Pricing:** free for 50 captures a month, no card (3 collections, 1 on a schedule). The paid plan is $15 a month for 2,000 captures, with a 7-day free trial that needs a card: your card is charged $15 when the trial ends, then every month, unless you cancel first. Cancel anytime from Billing in your account. https://capturebatch.com/pricing

> The server runs at the URL above, so this repository has no server code to build. It holds client configs and a small script that walks the server's OAuth discovery.

## What your assistant can do

| Tool | What it does | Try asking |
|---|---|---|
| `capture_urls` | Captures up to 100 public pages, or a saved collection, as one run: desktop, mobile or both, full page or viewport, PNG or PDF | "Take full-page desktop and mobile screenshots of these 12 pages." |
| `create_collection` | Saves a named list of up to 100 pages with its capture settings | "Save our pricing pages as a collection called Competitor pricing." |
| `update_collection` | Renames a collection, edits its pages or changes its settings | "Add https://example.com/plans to Competitor pricing and switch it to PDF." |
| `list_collections` | Saved collections with their pages, settings and schedule | "Which collections are on a schedule?" |
| `schedule_collection` | Captures a collection every day, week or month at an hour you choose (UTC); the account owner is emailed a link when each run finishes | "Capture Competitor pricing every Monday at 07:00 UTC." |
| `pause_schedule` | Stops a collection's scheduled captures; nothing is deleted | "Pause the schedule for Competitor pricing." |
| `list_runs` | Recent runs with how many captures succeeded, failed or are pending | "How did this morning's runs go?" |
| `get_run` | One run and every capture in it, with the reason for any failure | "Which pages failed in the last run, and why?" |
| `get_capture` | A private link to one capture's image or PDF; links last 60 minutes | "Show me the mobile screenshot of the home page from the last run." |
| `download_run` | A private link to a ZIP of a run with a manifest; links last 60 minutes | "Give me a ZIP of yesterday's run." |
| `get_url_history` | The dated captures of one web address across every run, back 12 months | "How has https://example.com/pricing looked over the last six months?" |
| `get_usage` | Captures used this month, how many are left and when the count resets | "How many captures do I have left this month?" |
| `get_account_status` | Whether the account is ready, with a link if not | "Is CaptureBatch ready to use?" |

Schedules run on CaptureBatch's servers, so history builds up whether or not an assistant is connected.

## Connect

1. Create an account at https://capturebatch.com.
2. Add the server to your client with one of the guides below.
3. Sign in in the browser and approve access. Your assistant never sees a password or key.
4. Ask: "Is CaptureBatch ready to use?"

### Claude (claude.ai, Claude Desktop and the mobile apps)

Open https://claude.ai/directory/capturebatch and choose **Connect**, or go to Customize → Connectors → **Add custom connector** and paste `https://mcp.capturebatch.com/mcp`.

### ChatGPT

1. Open Plugins in ChatGPT on the web.
2. Choose **+**, then **Add custom MCP server**.
3. Name it CaptureBatch and enter `https://mcp.capturebatch.com/mcp` under Connection.
4. Choose **OAuth**, confirm the warning about custom servers, then choose **Create as a plugin**.
5. Sign in to CaptureBatch and allow the connection, then type `@` in a chat and pick CaptureBatch.

Custom MCP servers can only be added in ChatGPT on the web, and OpenAI decides which plans may add them; a workspace admin may need to allow it.

### Claude Code

```sh
claude mcp add --transport http capturebatch https://mcp.capturebatch.com/mcp
```

Then run `/mcp` in Claude Code and choose **capturebatch** to sign in. The same command is in [`configs/claude-code.sh`](configs/claude-code.sh).

### Cursor

Add [`configs/cursor.json`](configs/cursor.json) to `~/.cursor/mcp.json` (or `.cursor/mcp.json` in a project):

```json
{
  "mcpServers": {
    "capturebatch": {
      "url": "https://mcp.capturebatch.com/mcp"
    }
  }
}
```

### VS Code

Add [`configs/vscode.json`](configs/vscode.json) to `.vscode/mcp.json`:

```json
{
  "servers": {
    "capturebatch": {
      "type": "http",
      "url": "https://mcp.capturebatch.com/mcp"
    }
  }
}
```

### Other MCP clients

Any client that supports remote Streamable HTTP servers with OAuth works. [`examples/oauth-discovery.sh`](examples/oauth-discovery.sh) prints the protected-resource and authorization-server metadata the client reads to sign in.

### Clients that only run local (stdio) servers

[`capturebatch-mcp`](npm/) is a small launcher that starts [`mcp-remote`](https://www.npmjs.com/package/mcp-remote) against the hosted server; the first run opens your browser to sign in. Needs Node.js 20 or later.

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

## Limits

- One address on one device is one capture, and a capture that fails is reported with its reason and not counted. 2,000 captures a month.
- A batch or collection holds up to 100 addresses. For a longer list, save it as several collections with the same schedule: 200 addresses is two collections of 100, captured at the same hour.
- At most 2 captures at a time of any one site and 30 captures a minute per account, so a batch cannot flood a site. Full-page captures stop at 15,000 pixels tall; a PDF stops at 50 pages.
- Only public pages can be captured: pages behind a sign-in, private network addresses and captcha walls are refused or shown as a visitor would see them.
- Cookie banners stay in captures unless the batch or collection has "Hide cookie banners" ticked in the dashboard: the banners of supported consent tools are then hidden, never accepted or refused. Captures started from an assistant keep banners, except runs of a collection with that option on.
- Captures are kept for 12 months and then deleted automatically, with their files and ZIP downloads.
- Not included: a public screenshot API, visual change alerts, signed-in pages, custom scripts and video capture.

## Support

hello@capturebatch.com · https://capturebatch.com/support

CaptureBatch is operated by Lalian Limited.
