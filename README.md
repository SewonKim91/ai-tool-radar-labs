# AI Tool Radar Labs

Working material behind the articles on [AI Tool Radar](https://ai.veganmore.net/) — the test images, the exact settings, the raw numbers, and small browser demos you can open yourself.

AI Tool Radar publishes hands-on tests of AI tools. Every article goes with a record of what was actually run: which version, which settings, what came back, and where the test stops being able to tell you anything. This repository holds those records so you can check the numbers instead of trusting a screenshot, and re-run the parts that are worth re-running.

## Experiments

| Folder | What is in it | Article |
| --- | --- | --- |
| [`experiments/claude-artifacts-handoff-checker/`](experiments/claude-artifacts-handoff-checker/) | A browser form that checks required shift details and makes a handoff note | [Build and Share a Team-Only Windows App With Claude Artifacts](https://ai.veganmore.net/claude-artifacts-team-windows-handoff-app/) |
| [`experiments/gpt-6-comparison/`](experiments/gpt-6-comparison/) | Compare six models by benchmark score, estimated minutes per task, and API price. The [November 21, 2026 CSV](experiments/gpt-6-comparison/data/model-summary-2026-11-21.csv) matches the article tables. The folder also includes the November 18 snapshot. | [GPT-6 Models Compared: Performance, Speed, and Cost](https://ai.veganmore.net/gpt-6-models-compared-performance-speed-cost/) |
| [`experiments/tesseract-js-receipt-ocr/`](experiments/tesseract-js-receipt-ocr/) | Two fictional receipt images, the four OCR runs on them, and a browser demo you can point at your own photos | [Read Korean and Japanese Receipts in Your Browser with Tesseract.js](https://ai.veganmore.net/tesseract-js-korean-japanese-receipt-ocr/) |
| [`experiments/trellis-2-image-to-3d/`](experiments/trellis-2-image-to-3d/) | The exported GLB from a TRELLIS.2 run, the input photograph, two rendered views, and a viewer page | [TRELLIS.2 Explained: Turn a Product Photo into a 3D Model](https://ai.veganmore.net/trellis-2-product-photo-3d-model/) |

## Guides and comparisons

| Post | Topic | Link |
| --- | --- | --- |
| GPT-6 Models Compared: Performance, Speed, and Cost | Model selection on benchmark, speed, and price | [Read](https://ai.veganmore.net/gpt-6-models-compared-performance-speed-cost/) |
| Read Korean and Japanese Receipts in Your Browser with Tesseract.js | Browser OCR for CJK receipts | [Read](https://ai.veganmore.net/tesseract-js-korean-japanese-receipt-ocr/) |
| TRELLIS.2 Explained: Turn a Product Photo into a 3D Model | Image-to-3D from a single photo | [Read](https://ai.veganmore.net/trellis-2-product-photo-3d-model/) |
| MuJoCo 4 Explained: What Can Robot Simulation Tell You? | Contact points in robot simulation | [Read](https://ai.veganmore.net/mujoco-4-robot-simulation-contact-points/) |
| FastMCP Explained: Let AI Query Your Company Data | MCP servers in front of internal data | [Read](https://ai.veganmore.net/fastmcp-company-data-sales-query/) |
| Claude Opus 5.5 vs GPT-6 Astra | Coding benchmarks, API cost, workflow trade-offs | [Read](https://ai.veganmore.net/claude-opus-5-5-vs-gpt-6-astra-2026/) |
| Cursor vs Devin Desktop (formerly Windsurf) | AI code editors: workflow and pricing | [Read](https://ai.veganmore.net/cursor-vs-windsurf-2026-comparison/) |
| MCP Servers for AI Coding: 10 Practical Options | MCP architecture and setup | [Read](https://ai.veganmore.net/mcp-servers-ai-coding-2026/) |
| AI Agent Frameworks Explained: LangGraph, CrewAI, Pydantic AI, Microsoft Agent Framework | Choosing an agent framework | [Read](https://ai.veganmore.net/ai-agent-frameworks-langgraph-crewai-pydantic-microsoft/) |
| n8n vs Dify: Which Fits Your AI Workflow? | Self-hosted automation platforms | [Read](https://ai.veganmore.net/n8n-vs-dify-ai-workflow/) |
| vLLM vs SGLang vs Ollama: Choosing a Server and Measuring It Fairly | Local inference servers | [Read](https://ai.veganmore.net/local-llm-serving-benchmarks-vllm-sglang-ollama/) |

## How the numbers are labeled

Each data file says where its numbers came from, because the three kinds are not interchangeable:

- **Our measurement** — we ran the tool in a logged browser or local process and kept the output. The file records the versions, the settings, and the machine it ran on.
- **Third-party public measurement** — a benchmark we did not run, such as Artificial Analysis. The file records the source URL, the version of the index, and the date we read it.
- **Official vendor figures** — pricing and model metadata read from the vendor's own documentation, with the URL and the date.

The experiment READMEs give the dates for each dataset. Check the snapshot date when comparing prices or estimated response times.

## How to run the demos

The pages are plain static files with no build step. Serve the repository root and open the demo folder:

```bash
git clone https://github.com/SewonKim91/ai-tool-radar-labs.git
cd ai-tool-radar-labs
python3 -m http.server 8000
```

- Receipt OCR demo: <http://localhost:8000/experiments/tesseract-js-receipt-ocr/>
- GLB viewer: <http://localhost:8000/experiments/trellis-2-image-to-3d/viewer.html>
- Handoff checker: <http://localhost:8000/experiments/claude-artifacts-handoff-checker/>

Use a local server rather than opening `index.html` from disk: the OCR demo runs Tesseract in a web worker and loads language data over the network, and browsers block both on `file://` URLs in most configurations.

## What you will not find here

No API keys, credentials, or account data, and nothing that came out of a private analytics dashboard. Test receipts are synthetic documents with invented merchants, and the only photograph in the repository is a public Creative Commons image, credited in [ATTRIBUTION.md](ATTRIBUTION.md).

## License

Code is MIT licensed. The data files, the receipt images, and the rendered views are CC BY 4.0. The sneaker input photograph is CC BY 2.0 by its original photographer. Article text stays with AI Tool Radar — link to it rather than copying it. Details in [ATTRIBUTION.md](ATTRIBUTION.md).

## Contact

Corrections and re-runs are welcome: open an issue here, or use the contact page on [ai.veganmore.net](https://ai.veganmore.net/).

