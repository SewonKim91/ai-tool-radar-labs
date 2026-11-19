# GPT-6 model comparison — data and sources

Data behind [GPT-6 Models Compared: Performance, Speed, and Cost](https://ai.veganmore.net/gpt-6-models-compared-performance-speed-cost/).

This folder does not contain a benchmark we ran. It is a dated transcription of two public sources, kept as a file so the numbers in the article can be checked and re-checked later. That distinction matters: if a model score moves next week, the file still shows what the article was looking at on November 18, 2026.

## Files

| File | Contents |
| --- | --- |
| [`detail-evidence.json`](detail-evidence.json) | The two sub-benchmark scores per model, with the source URL, the row identifier used on each source page, and the definition of both benchmarks |
| [`data/model-summary.csv`](data/model-summary.csv) | One flat row per model: index, estimated minutes per task, API rates, and the two sub-scores, for spreadsheet work |

## Where each column comes from

| Column | Source | Notes |
| --- | --- | --- |
| Intelligence Index | Artificial Analysis Intelligence Index **v5.0.1**, snapshot of 2026-11-18 | Nine evaluations combined into one score. Every model is read at its **max** reasoning preset |
| Est. min per task | Artificial Analysis | Estimated minutes per index task, from token use and output speed. A short chat or a coding session can differ a lot from this figure |
| Input / output USD per 1M tokens | OpenAI API pricing, Standard tier, short context, uncached | Cached input, long context, and built-in tools are charged differently |
| FrontierCode-AA 2.0 | Artificial Analysis, 132 tasks | Rubric score for changes to real open-source repositories; a blocking check failure or a flagged attempt to look up the solution scores zero |
| AutomationBench-AA | Artificial Analysis, 657 tasks | Share of each task's objectives completed across simulated SaaS apps; any guardrail violation scores zero for the task |

Sub-benchmark values are stored as fractions in the JSON (`0.453801767676768`) and rounded to four decimals in the CSV. Multiply by 100 for the percentages shown in the article.

| Model | API id | Index | Est. min | $/1M in | $/1M out | FrontierCode-AA 2.0 | AutomationBench-AA |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| GPT-6.2 Astra | `gpt-6.2-astra` | 62 | 12.9 | 8 | 40 | 45.38% | 77.25% |
| GPT-6.2 Sol | `gpt-6.2-sol` | 57 | 8.0 | 2 | 10 | 44.38% | 71.28% |
| GPT-6 Astra | `gpt-6-astra` | 57 | 20.0 | 10 | 50 | 42.37% | 68.49% |
| GPT-6 Sol | `gpt-6-sol` | 44 | 7.7 | 2 | 10 | 35.58% | 61.63% |
| GPT-6.1 Terra | `gpt-6.1-terra` | 51 | 14.5 | 1 | 5 | 42.32% | 60.17% |
| GPT-6 Luna | `gpt-6-luna` | 28 | 12.1 | 0.10 | 0.50 | 25.17% | 53.17% |

## What this data cannot tell you

- **It is not a ranking of your workload.** These are aggregate scores. Two models within a point of each other can behave very differently on your prompts, your tools, and your context length.
- **The reasoning budget is not equal in effort, only in setting.** All six are read at max reasoning, but they do not necessarily use the same number of reasoning tokens, so the index and the time estimate both reflect different amounts of thinking.
- **Time is an estimate, not a measurement we took.** It is derived from token use and output speed on the index tasks. Your latency will depend on your network, your prompt length, and how many tools the model calls.
- **Prices change.** The rates here are a snapshot. Check the vendor's pricing page before you budget anything.

Checked 2026-11-18 (KST).

## Sources

- Artificial Analysis — model pages and the embedded chart data for each `(Max)` row: <https://artificialanalysis.ai/models/creators/openai>
- FrontierCode-AA 2.0: <https://artificialanalysis.ai/evaluations/frontiercode-2-0>
- AutomationBench-AA: <https://artificialanalysis.ai/evaluations/automationbench-aa>
- Methodology (how index and time are defined): <https://artificialanalysis.ai/methodology/>
- OpenAI API pricing: <https://developers.openai.com/api/docs/pricing>

Third-party benchmark data is reproduced here for reference with attribution. Artificial Analysis and OpenAI are not affiliated with this repository.
