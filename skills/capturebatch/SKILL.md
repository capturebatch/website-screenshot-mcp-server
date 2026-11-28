---
name: capturebatch
description: Take screenshots of many web pages at once and repeat them on a schedule through the CaptureBatch MCP server. Use when the user wants desktop or mobile screenshots or PDFs of a list of URLs, a ZIP of a run, a saved list of pages captured daily, weekly or monthly, or the dated history of how a page looked over the last 12 months.
license: MIT
compatibility: Needs an MCP client that supports remote Streamable HTTP servers with OAuth sign-in, and a CaptureBatch account.
---

# CaptureBatch

CaptureBatch is a hosted MCP server for website screenshots. It captures many public pages at once, on desktop and mobile, full page or viewport, as PNG or PDF, repeats saved lists on a schedule, and keeps a dated history of every page.

## Connect

Add the remote MCP server `https://mcp.capturebatch.com/mcp` (Streamable HTTP). The client opens a browser to sign in with OAuth; no password or key is shared with the assistant. The user needs a CaptureBatch account (https://capturebatch.com): $15 a month for 2,000 captures, with a 7-day free trial that needs a card.

If a tool says the account is not ready, call `get_account_status` and give the user the link it returns. Never ask for a card or payment details in the chat.

## Tools

- `capture_urls`: capture up to 100 public pages, or a saved collection, as one run: desktop, mobile or both, full page or viewport, PNG or PDF. It runs in the background; follow it with `get_run`.
- `create_collection`: save a named list of up to 100 pages with its capture settings.
- `update_collection`: rename a collection, edit its pages or change its settings.
- `list_collections`: saved collections with their pages, settings and schedule.
- `schedule_collection`: capture a collection every day, week or month at an hour in UTC. The account owner is emailed a link when each run finishes.
- `pause_schedule`: stop a collection's scheduled captures; nothing is deleted.
- `list_runs` and `get_run`: recent runs, and every capture in one run with the reason for any failure.
- `get_capture`: a link to one capture's image or PDF.
- `download_run`: a link to a ZIP of a run with a manifest. Links last 60 minutes and work for anyone holding them, so share them only with the user.
- `get_url_history`: the dated captures of one web address, back 12 months.
- `get_usage`: captures used this month, how many are left and when the count resets.
- `get_account_status`: whether the account is ready to use.

## Common requests

- "Take full-page desktop and mobile screenshots of these 12 pages." Call `capture_urls`, then `get_run` until it finishes.
- "Save our pricing pages as a collection called Competitor pricing and capture it every Monday at 07:00 UTC."
- "Give me a ZIP of yesterday's run."
- "How has https://example.com/pricing looked over the last six months?"

## Limits

- One address on one device is one capture; a failed capture is reported with its reason and not counted. 2,000 captures a month.
- A batch or collection holds up to 100 addresses. For a longer list, save several collections with the same schedule.
- Only public pages: sign-in pages, private network addresses and captcha walls are refused or shown as a visitor sees them. Captures started from the assistant keep cookie banners, except runs of a collection whose owner ticked Hide cookie banners in the dashboard; banners are hidden, never accepted or refused.
- Captures are kept for 12 months and then deleted automatically.
- Not included: a public screenshot API, visual change alerts, signed-in pages, custom scripts and video capture.

Docs: https://capturebatch.com/docs · Support: hello@capturebatch.com
