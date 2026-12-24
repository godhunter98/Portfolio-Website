---
title: "Shakespeare GPT"
date: 2025-01-01
weight: 3
category: "Transformers"
summary: "I trained a small decoder-only transformer on Shakespeare to learn how attention and sampling work."
repo: "nano_transformers"
---

I built a small **decoder-only transformer (Shakespeare GPT)** from scratch in PyTorch, inspired by Andrej Karpathy’s nanoGPT series.

### Why I built this

I wanted to see how each part of the model affects the text it generates. I implemented the following components in PyTorch.

- Tokenization
- Embeddings
- Multi-head self-attention
- Residual connections
- Training loop & sampling

### What’s inside the repo

- `bigram.ipynb` – main notebook implementing and training the model
- `train.py` – script to train on a dataset end-to-end
- `inferencing_trained_model.ipynb` – sampling from the trained model and generating Shakespeare-like text

The model was trained on a **Tesla T4 GPU**, and I was able to drive the training loss down to around **0.97**.

{{< source >}}
