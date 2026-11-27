# GPT-6 model comparison — data and sources

Data behind [GPT-6 Models Compared: Performance, Speed, and Cost](https://ai.veganmore.net/gpt-6-models-compared-performance-speed-cost/).

The [November 21, 2026 CSV](data/model-summary-2026-11-21.csv) matches the two tables in the article. Artificial Analysis estimated the minutes per task from token use and output speed. All six estimates changed between the two snapshots. For example, GPT-6.2 Astra went from 12.9 to 14.2 minutes. OpenAI supplied the API rates.

## Files

| File | Contents |
| --- | --- |
| [November 21 CSV](data/model-summary-2026-11-21.csv) | Article figures for six models, including the index, estimated minutes per task, API rates, and two sub-benchmark scores |
| [November 18 CSV](data/model-summary.csv) | Earlier snapshot with the same columns, retained at its original URL |
| [November 18 source details](detail-evidence.json) | Full-precision sub-benchmark scores, source URLs, row identifiers, and benchmark definitions |

## Where each column comes from

| Column | Source | Notes |
| --- | --- | --- |
| Intelligence Index | Artificial Analysis Intelligence Index **v5.0.1** | Both snapshots use nine evaluations and each model's **max** reasoning preset |
| Est. min per task | Artificial Analysis | Estimated minutes per index task, from token use and output speed. A short chat or a coding session can differ a lot from this figure |
| Input / output USD per 1M tokens | OpenAI API pricing, Standard tier, short context, uncached | Cached input, long context, and built-in tools are charged differently |
| FrontierCode-AA 2.0 | Artificial Analysis, 132 tasks | Rubric score for changes to real open-source repositories; a blocking check failure or a flagged attempt to look up the solution scores zero |
| AutomationBench-AA | Artificial Analysis, 657 tasks | Share of each task's objectives completed across simulated SaaS apps; any guardrail violation scores zero for the task |

Sub-benchmark values are stored as fractions in the JSON (`0.453801767676768`) and rounded to four decimals in the CSV. Multiply by 100 for the percentages shown in the article.

### November 21, 2026 article figures

| Model | API id | Index | Est. min | $/1M in | $/1M out | FrontierCode-AA 2.0 | AutomationBench-AA |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| GPT-6.2 Astra | `gpt-6.2-astra` | 62 | 14.2 | 8 | 40 | 45.38% | 77.25% |
| GPT-6.2 Sol | `gpt-6.2-sol` | 57 | 9.6 | 2 | 10 | 44.38% | 71.28% |
| GPT-6 Astra | `gpt-6-astra` | 57 | 21.4 | 10 | 50 | 42.37% | 68.49% |
| GPT-6 Sol | `gpt-6-sol` | 44 | 8.0 | 2 | 10 | 35.58% | 61.63% |
| GPT-6.1 Terra | `gpt-6.1-terra` | 51 | 16.1 | 1 | 5 | 42.32% | 60.17% |
| GPT-6 Luna | `gpt-6-luna` | 28 | 12.4 | 0.10 | 0.50 | 25.17% | 53.17% |

## What this data cannot tell you

- **It is not a ranking of your workload.** These are aggregate scores. Two models within a point of each other can behave very differently on your prompts, your tools, and your context length.
- **The reasoning budget is not equal in effort, only in setting.** All six are read at max reasoning, but they do not necessarily use the same number of reasoning tokens, so the index and the time estimate both reflect different amounts of thinking.
- **Time is an estimate, not a measurement we took.** It is derived from token use and output speed on the index tasks. Your latency will depend on your network, your prompt length, and how many tools the model calls.
- **Prices change.** The rates here are a snapshot. Check the vendor's pricing page before you budget anything.

## Sources

- Artificial Analysis — model pages and the embedded chart data for each `(Max)` row: <https://artificialanalysis.ai/models/creators/openai>
- FrontierCode-AA 2.0: <https://artificialanalysis.ai/evaluations/frontiercode-2-0>
- AutomationBench-AA: <https://artificialanalysis.ai/evaluations/automationbench-aa>
- Methodology (how index and time are defined): <https://artificialanalysis.ai/methodology/>
- OpenAI API pricing: <https://developers.openai.com/api/docs/pricing>

Third-party benchmark data is reproduced here for reference with attribution. Artificial Analysis and OpenAI are not affiliated with this repository.
