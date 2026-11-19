# Receipt OCR with Tesseract.js — test images, raw output, and a browser demo

Material behind [Read Korean and Japanese Receipts in Your Browser with Tesseract.js](https://ai.veganmore.net/tesseract-js-korean-japanese-receipt-ocr/).

The article's claim is narrow: Tesseract.js reads clean, machine-printed Korean and Japanese receipts well enough that you have to check a few fields, and reads them as noise if you leave the language on English. This folder has the two images and all four outputs so you can judge that for yourself, plus a page that runs the same engine in your browser.

## Files

| File | What it is |
| --- | --- |
| [`index.html`](index.html) | The demo. Loads Tesseract.js 7.0.0 from a CDN, runs OCR in a web worker, shows the text and confidence |
| [`samples/receipt-ko.png`](samples/receipt-ko.png) | Fictional Korean café receipt, 660 × 850, total ₩12,500 |
| [`samples/receipt-ja.png`](samples/receipt-ja.png) | Fictional Japanese store receipt, 660 × 850, total ¥1,280 |
| [`results/ocr-runs.json`](results/ocr-runs.json) | All four runs with the exact recognized text, confidence, engine version, language-data checksums, and the ground truth for each image |

Both receipts are synthetic documents with invented merchants, dates, and amounts, rendered for testing. They are not photographs of anyone's purchase.

## How the runs were made

- Same PNG per language pair: `eng` then `kor` on the Korean receipt, `eng` then `jpn` on the Japanese one.
- Isolated Chrome web worker, Tesseract.js and tesseract.js-core **7.0.0**, engine mode **LSTM_ONLY (OEM 1)**, page segmentation **SINGLE_BLOCK (PSM 6)**.
- Language data `4.0.0_best_int` for `eng`, `kor`, and `jpn`, served locally; checksums are in `results/ocr-runs.json`.
- No rotation, thresholding, or cropping between runs.

## Results

| Image | Language | Confidence | What came out |
| --- | --- | ---: | --- |
| `receipt-ko.png` | `eng` | 34 | Unusable: `HE C7 of`, `If IF`, `oI 83H FMAM ZARELICH` |
| `receipt-ko.png` | `kor` | 91 | All fields present, one number damaged |
| `receipt-ja.png` | `eng` | 42 | Unusable: `I< pv—F`, `CHRHYINES TENET` |
| `receipt-ja.png` | `jpn` | 91 | All fields present, currency glyph wrong |

The two useful blocks, exactly as returned (backslashes are literal):

`kor` on the Korean receipt:

```
바다커피

구매 영수증

날짜 2026-11-10

아메리카노                                  5000
버터 크루아상              7,500
합계                \12,500
이용해 주셔서 감사합니다
```

`jpn` on the Japanese receipt:

```
に 】
さく ら マ ー ト
お 買い 上 げ 明 細
日 付 2026-11-10
お に ぎり 380
お 茶 220
サン ドイ ッ チ 680
合計 \1,280
ご 利用 あり が と う ご ざ い ま す
```

### What to take from that

- **Language setting is not a detail.** Extracting the text with `eng` on either receipt produced garbage at confidence 34–42. If your receipts are Korean or Japanese, set the language before you blame the engine.
- **The right language still returns two things you cannot trust.** The won sign came back as a backslash (`\12,500`), the yen sign as a backslash (`\1,280`), and the thousands separator on `5,000` was dropped. Any code that parses the total must not assume the currency symbol survived, and should not assume a comma is there.
- **Whitespace is inserted inside Japanese words** (`さく ら マ ー ト`). String matching on merchant names needs whitespace-insensitive comparison.
- **Everything else held.** Merchant, date, item names, item prices, and the totals label were all readable, and the item prices kept their separators.

## Run the demo

```bash
cd ai-tool-radar-labs
python3 -m http.server 8000
# open http://localhost:8000/experiments/tesseract-js-receipt-ocr/
```

Use a local server, not `file://`. Browsers block web workers and cross-origin language-data requests on `file://` URLs, and the demo will fail with a load error instead of an OCR result.

The first run downloads the engine plus the language data for the language you chose (a few megabytes) and then caches it. Pick a language, press **Read receipt**, and the recognized text, mean confidence, and elapsed time appear on the right. You can load a photo of your own; it is read in the page and never uploaded anywhere.

## Limits

Two clean, flat, high-contrast, machine-printed images on one browser version do not add up to an accuracy rate for real receipts. Thermal paper fade, skew, folds, phone-camera blur, and multi-column layouts are all absent from this test. Nothing here supports a claim about recognition accuracy in production; it supports a claim about what these two files produced under these settings.

Checked 2026-11-18 (KST).

## License

Test images and result files: CC BY 4.0. Demo code: MIT. See the repository [ATTRIBUTION.md](../../ATTRIBUTION.md).
