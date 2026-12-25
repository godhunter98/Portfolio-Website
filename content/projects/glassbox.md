---
title: GlassBox
weight: 1
category: AI agents
summary: A Python coding agent that lets you inspect tool calls, review shell commands and resume a session.
repo: glassbox
---

I wanted to see exactly what a coding agent does between receiving a request and producing a patch. I built GlassBox as a local command-line tool so I could follow each step.

## How it works

The agent can list files, read and edit them, run commands and execute scripts. It inspects the results before choosing its next step. A Pydantic registry defines the tools and their inputs, and the terminal asks for confirmation when a command triggers a safety check.

## API authentication

GlassBox validates the API key for DeepSeek or OpenRouter during setup and lists the models available from that provider.

## Picking up where you left off

GlassBox saves conversations in SQLite so you can return to an earlier task. I wrote tests for how it reconstructs a session, routes commands and invokes tools.

{{< source >}}
