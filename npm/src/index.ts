#!/usr/bin/env node
import { spawn } from "node:child_process"
import { createRequire } from "node:module"

const endpoint = "https://mcp.capturebatch.com/mcp"
const args = process.argv.slice(2)

if (args.includes("--help") || args.includes("-h")) {
    process.stdout.write(`capturebatch-mcp: CaptureBatch MCP server for stdio MCP clients

Connects Claude Desktop, Cursor, VS Code or any stdio MCP client to CaptureBatch's
hosted MCP server (${endpoint}): screenshots of many web pages at once, repeated
on a schedule, with a dated history of every page for 12 months.
The first run opens your browser to sign in to CaptureBatch with OAuth.

Usage: capturebatch-mcp

Docs: https://capturebatch.com/docs
`)
    process.exit(0)
}

const proxy = createRequire(import.meta.url).resolve("mcp-remote/dist/proxy.js")
const child = spawn(process.execPath, [proxy, endpoint, ...args], { stdio: "inherit" })

for (const signal of ["SIGINT", "SIGTERM"] as const) {
    process.on(signal, () => child.kill(signal))
}

child.on("exit", (code, signal) => {
    if (signal !== null) {
        process.kill(process.pid, signal)
        return
    }
    process.exit(code ?? 1)
})
