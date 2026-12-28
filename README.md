# Website screenshot MCP server: batch and scheduled screenshots from Claude, ChatGPT and Cursor

<img src="logo.png" alt="CaptureBatch" width="96" align="right">

[![CaptureBatch MCP connector](https://glama.ai/mcp/connectors/com.capturebatch/capturebatch/badges/score.svg)](https://glama.ai/mcp/connectors/com.capturebatch/capturebatch) [![mcptry](https://mcptry.com/badge/com.capturebatch/capturebatch)](https://mcptry.com/servers/com.capturebatch/capturebatch)

[![Install in VS Code](https://img.shields.io/badge/VS_Code-Install_CaptureBatch-0098FF?logo=visualstudiocode&logoColor=white)](https://insiders.vscode.dev/redirect/mcp/install?name=capturebatch&config=%7B%22type%22:%22http%22%2C%22url%22:%22https://mcp.capturebatch.com/mcp%22%7D) [![Install in Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=capturebatch&config=eyJ1cmwiOiJodHRwczovL21jcC5jYXB0dXJlYmF0Y2guY29tL21jcCJ9) [![Add to Kiro](https://kiro.dev/images/add-to-kiro.svg)](https://kiro.dev/launch/mcp/add?name=capturebatch&config=%7B%22url%22%3A%22https%3A%2F%2Fmcp.capturebatch.com%2Fmcp%22%7D)

**CaptureBatch is a hosted MCP server for website screenshots.** Connect it to Claude, ChatGPT, Cursor or any MCP client, then ask your assistant to screenshot a list of pages at once, save the list as a collection, capture it every day, week or month, and look back through a dated history of every page for 12 months.

Nothing to install, no API key and no code. Desktop and mobile, full-page or viewport PNGs, or A4 PDFs, and one ZIP per run.

**Who runs it:** CaptureBatch publishes this repository, its plugins and its skill, and operates the hosted service they connect to.

**This repository and its plugins are free (MIT).** The hosted server requires a CaptureBatch account. Start free with 50 captures a month and no card. The paid plan includes 2,000 captures for $29 a month plus any tax, charged at checkout when you subscribe and then monthly. Cancel anytime from Billing. No trial.

- **Server URL:** `https://mcp.capturebatch.com/mcp` (Streamable HTTP, OAuth 2.1 sign-in)
- **Website:** https://capturebatch.com/?ref=github-readme
- **Docs:** https://capturebatch.com/docs?ref=github-readme
- **Support:** hello@capturebatch.com · https://capturebatch.com/support?ref=github-readme
- **Privacy policy:** https://capturebatch.com/privacy · **Terms:** https://capturebatch.com/terms
- **Claude directory:** https://claude.ai/directory/capturebatch
- **Glama:** https://glama.ai/mcp/connectors/com.capturebatch/capturebatch
- **[Pricing](https://capturebatch.com/pricing?ref=github-readme)** includes a free plan with three collections and one active schedule.

> The server runs at the URL above, so this repository has no server code to build. It holds client configs and a small script that walks the server's OAuth discovery.

## What your assistant can do

| Tool | What it does | Try asking |
|---|---|---|
| `capture_urls` | Captures up to 200 public pages (100 on the free plan), or a saved collection, as one run: desktop, mobile or both, full-page or viewport PNGs, or A4 PDFs | "Take full-page desktop and mobile screenshots of these 12 pages." |
| `create_collection` | Saves a named list of up to 200 pages (100 on the free plan) with its capture settings | "Save our pricing pages as a collection called Competitor pricing." |
| `update_collection` | Renames a collection, edits its pages or changes its settings | "Add https://example.com/plans to Competitor pricing and switch it to PDF." |
| `list_collections` | Saved collections with their pages, settings and schedule | "Which collections are on a schedule?" |
| `schedule_collection` | Captures a collection every day, week or month at an hour you choose (UTC); the owner can receive a link when each run finishes | "Capture Competitor pricing every Monday at 07:00 UTC." |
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

1. Create an account at https://capturebatch.com/?ref=github-readme.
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

### Kiro

Open the Powers panel, choose **Add Custom Power**, then **Import power from GitHub** and paste `https://github.com/capturebatch/website-screenshot-mcp-server`. Or use the "Add to Kiro" button above for the MCP server alone.

### Gemini CLI

```sh
gemini extensions install https://github.com/capturebatch/website-screenshot-mcp-server
```

Then run `/mcp auth capturebatch` in Gemini CLI to sign in.

### Hermes Agent

```sh
hermes plugins install capturebatch/website-screenshot-mcp-server
hermes mcp login capturebatch
```

The plugin marks the server as untrusted, so by default Hermes asks you before a CaptureBatch tool runs. You can allow a tool for the rest of the chat or always, and Hermes does not ask if you have turned its approvals off.

The [`hermes`](https://github.com/capturebatch/website-screenshot-mcp-server/tree/hermes) branch holds the version submitted to the Hermes plugin catalog. Its skill applies only when you ask for CaptureBatch or have already chosen it.

### The skill on its own

```sh
npx skills add capturebatch/website-screenshot-mcp-server
```

The skill tells an agent how to use the server's tools, so connect the server as well.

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

## What the plugin files do

`plugin.json`, `mcp.json`, `.mcp.json`, `gemini-extension.json`, `.cursor-plugin/` and `dev.kiro/` hold configuration only. They run no code on your machine, read no local files and install nothing.

- **Network:** tool calls go to `mcp.capturebatch.com`, and sign-in opens `mcp.capturebatch.com` and `app.capturebatch.com` in your browser. CaptureBatch's servers then open the public pages you ask for.
- **Sign-in:** OAuth 2.1. Your client stores the token; the plugin holds no key.
- **What is kept:** the addresses you send and the captures made from them, for 12 months. See the [privacy policy](https://capturebatch.com/privacy).
- **What it can change:** tools can start captures, save and edit collections, and start or pause schedules. Captures use your monthly allowance. No tool deletes anything or makes a payment.
- **Tools** come from the hosted server, so they are not fixed by a version of this repository.

## Limits

- One address on one device is one capture, and a capture that fails is reported with its reason and not counted.
- A batch or collection holds up to 200 public URLs on the paid plan or 100 on a free account. A batch must fit the remaining monthly allowance.
- At most 2 captures at a time of any one site (1 on a free account) and 30 captures a minute per account, so a batch cannot flood a site. Full-page captures stop at 15,000 pixels tall; a PDF stops at 50 pages.
- Only public pages can be captured: pages behind a sign-in, private network addresses and captcha walls are refused or shown as a visitor would see them.
- Cookie banners stay in captures unless the batch or collection has "Hide cookie banners" ticked in the dashboard: the banners of supported consent tools are then hidden, never accepted or refused. Captures started from an assistant keep banners, except runs of a collection with that option on.
- Captures are kept for 12 months and then deleted automatically, with their files and ZIP downloads.
- Scheduled PNGs can trigger visual change emails. Use the web app to choose change-only email, compare runs side by side and download a two-run evidence pack. PDFs do not trigger change alerts.
- Not included: a public screenshot API, highlighted differences, signed-in pages, custom scripts and video capture.

## Support

hello@capturebatch.com · https://capturebatch.com/support?ref=github-readme
