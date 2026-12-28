# CaptureBatch

This power takes screenshots of many public web pages at once, repeats them on a schedule and keeps a dated history of every page for 12 months. It connects to the hosted CaptureBatch MCP server. CaptureBatch publishes this power and operates that service.

Use it only when the user asks for CaptureBatch or has already chosen it, not for a general screenshot or PDF request.

## What it covers

- Desktop and mobile screenshots of a list of pages, as full-page or viewport PNGs or A4 PDFs
- Saved collections captured every day, week or month
- One ZIP per run, and the dated captures of any address

## Where to start

1. The first tool call opens a browser to sign in to CaptureBatch. A free account has 50 captures a month and needs no card.
2. Call `get_account_status`. If the account is not ready, give the user the link it returns.
3. Ask for a run, for example "Take full-page desktop and mobile screenshots of these 12 pages", then follow it with `get_run` until it finishes.

One address on one device uses one capture. Check with the user before starting a large run or a schedule, because both use their monthly allowance. Only public pages can be captured.

The `capturebatch` skill describes every tool and the limits.
