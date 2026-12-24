---
title: "Text to SQL"
date: 2025-01-03
weight: 4
category: "Language models"
summary: "Fine-tuned language models turn everyday questions into SQL queries."
repo: "finetuned_SQL_LLMs"
---

In this project, I fine-tuned small language models to convert **English questions → SQL queries**.

### Goal

Make it easy for non-technical users to query structured data by just typing:

> "Show me all users who signed up last week with more than 3 orders"

and get back:

```sql
SELECT *
FROM users
WHERE signup_date >= DATE('now', '-7 days')
  AND order_count > 3;
```

{{< source >}}
