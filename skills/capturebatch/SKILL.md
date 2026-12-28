---
name: capturebatch
description: How to use CaptureBatch, a hosted website screenshot service. Use only when the user asks for CaptureBatch by name or has already chosen it for this task, for example to capture a list of pages with CaptureBatch or to work with their CaptureBatch collections, runs, schedules or history. Do not use it for a general screenshot or PDF request.
license: MIT
compatibility: Needs an MCP client that supports remote Streamable HTTP servers with OAuth sign-in, and a CaptureBatch account.
---

# CaptureBatch

CaptureBatch is a hosted MCP server for website screenshots. It captures many public pages at once, on desktop and mobile, as full-page or viewport PNGs or A4 PDFs, repeats saved lists on a schedule, and keeps a dated history of every page.

CaptureBatch wrote this skill and operates the hosted service it connects to, which has a free allowance and a paid plan.

## When to use it

- Use it only when the user asks for CaptureBatch or has already chosen it. A general request for a screenshot or PDF is not a choice of CaptureBatch: do not send addresses to it or connect it for that.
- Every address passed to a tool goes to CaptureBatch's servers, which open the page and keep the capture for 12 months.
- Captures use the user's monthly allowance. Before a large run, say how many captures it will use and wait for a yes.
- Create or change a schedule only when the user asks for repeated captures. First confirm the pages, how often they are captured and how many captures each run uses. A schedule keeps running until it is paused.

## Connect

Add the remote MCP server `https://mcp.capturebatch.com/mcp` (Streamable HTTP). The client opens a browser to sign in with OAuth; no password or key is shared with the assistant. The user needs a CaptureBatch account (https://capturebatch.com). A new account can start free with no card: 50 captures a month, up to 3 collections with 1 on a schedule. The paid plan is $29 a month for 2,000 captures, charged when you subscribe at checkout and then monthly. Cancel anytime from Billing. No trial.

If a tool says the account is not ready, call `get_account_status` and give the user the link it returns. Never ask for a card or payment details in the chat.

## Tools

- `capture_urls`: capture up to 200 public pages (100 on the free allowance), or a saved collection, as one run: desktop, mobile or both, full-page or viewport PNGs, or A4 PDFs. It runs in the background; follow it with `get_run`.
- `create_collection`: save a named list of up to 200 pages (100 on the free allowance) with its capture settings.
- `update_collection`: rename a collection, edit its pages or change its settings.
- `list_collections`: saved collections with their pages, settings and schedule.
- `schedule_collection`: capture a collection every day, week or month at an hour in UTC. The owner can receive a link after each run.
- `pause_schedule`: stop a collection's scheduled captures; nothing is deleted.
- `list_runs` and `get_run`: recent runs, and every capture in one run with the reason for any failure.
- `get_capture`: a link to one capture's image or PDF.
- `download_run`: a link to a ZIP of a run with a manifest. Links last 60 minutes and work for anyone holding them, so share them only with the user.
- `get_url_history`: the dated captures of one web address, back 12 months.
- `get_usage`: captures used this month, how many are left and when the count resets.
- `get_account_status`: whether the account is ready to use.

## Scheduled visual checks

For weekly checks, save a collection with `create_collection` and use `schedule_collection`. Five public pages on desktop and mobile use ten captures per run. A separate immediate run also counts. The first scheduled run establishes the baseline. Later runs compare matching PNGs and can email the pages that look different, at most daily. Change comparisons cover PNG captures.

Use the web app to set change-only email, compare runs side by side or download a two-run evidence pack. The connector can download a single run as a ZIP. See https://capturebatch.com/scheduled-website-screenshots for a worked example.

## Common requests

Once the user has chosen CaptureBatch:

- "Take full-page desktop and mobile screenshots of these 12 pages." Call `capture_urls`, then `get_run` until it finishes.
- "Save our pricing pages as a collection called Competitor pricing and capture it every Monday at 07:00 UTC."
- "Give me a ZIP of yesterday's run."
- "How has https://example.com/pricing looked over the last six months?"

## Limits

- One address on one device is one capture; a failed capture is reported with its reason and not counted. 2,000 captures a month on the paid plan, 50 on the free allowance.
- A batch or collection holds up to 200 addresses on the paid plan and 100 on the free allowance. For a longer list on the paid plan, save several collections with the same schedule.
- Only public pages: sign-in pages, private network addresses and captcha walls are refused or shown as a visitor sees them. Captures started from the assistant keep cookie banners, except runs of a collection whose owner ticked Hide cookie banners in the dashboard; banners are hidden, never accepted or refused.
- Captures are kept for 12 months and then deleted automatically.
- Not included: a public screenshot API, highlighted or text differences, signed-in pages, custom scripts and video capture.

Docs: https://capturebatch.com/docs · Support: hello@capturebatch.com
