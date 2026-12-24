---
title: "Portfolio tracker"
date: 2025-01-04
weight: 5
category: "Finance"
summary: "Track holdings and fetch market prices from the terminal with SQLite and Yahoo Finance."
repo: "portfolio_sql_cli_tool"
---

A **command-line portfolio tracker** that stores holdings in a local **SQLite database** and fetches prices automatically from **Yahoo Finance**.

Originally built as my **CS50 final project**, but designed to be genuinely useful.

### Features

- Add stocks with quantity – price is auto-fetched from Yahoo Finance
- View portfolio in a nicely formatted table using `tabulate`
- See live values in your terminal without opening a browser or Excel

### Tech

- Python
- SQLite (via `sqlite3`)
- `yfinance` for market data
- Clean, argument-based CLI (`portfolio_tool.py`)

{{< source >}}
