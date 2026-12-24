---
title: Market Snapshot
weight: 2
category: Financial data
summary: A daily visual brief on Indian markets combining prices, institutional flows and AI commentary.
repo: market-snapshot
---

I built a Python tool to answer a question I have at the market close. Did the Nifty 50 move because of a few large stocks, or did the rest of the market move with it?

## From quotes to a daily brief

The pipeline pulls prices through yfinance and institutional flows through nsepython. It counts advancing and declining stocks across the Nifty 50 and combines market breadth, momentum, volatility and fund flows into a sentiment indicator.

DeepSeek receives a condensed snapshot to draft the headline and commentary. The renderer combines the text with the figures and charts in a single PNG for sharing in chat.

{{< source >}}
