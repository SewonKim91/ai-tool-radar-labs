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
| `receipt-ko.png` | `eng` | 34 | The merchant name 바다커피 came back as `HE C7 of` |
| `receipt-ko.png` | `kor` | 91 | The output kept the merchant name and total digits but lost the won sign and the comma in `5,000` |
| `receipt-ja.png` | `eng` | 42 | Fragments included `I< pv—F` and `CHRHYINES TENET` |
| `receipt-ja.png` | `jpn` | 91 | The output kept the total digits, inserted spaces in the merchant name, and changed the yen sign to a backslash |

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
ご 利用 あり が と う ご ざ いま す
```

### What to take from that

- Check the amount and currency against the image before entering a total. The Korean and Japanese runs both returned a backslash for the currency sign (`\12,500` and `\1,280`).
- On the Korean receipt, the coffee price lost its thousands separator (`5,000` became `5000`). The croissant price kept its comma (`7,500`).
- The Japanese merchant name `さくらマート` came back as `さく ら マ ー ト`. Account for these spaces when matching the name to an expense record.

## Run the demo

```bash
cd ai-tool-radar-labs
python3 -m http.server 8000
# open http://localhost:8000/experiments/tesseract-js-receipt-ocr/
```

Use a local server, not `file://`. Browsers block web workers and cross-origin language-data requests on `file://` URLs, and the demo will fail with a load error instead of an OCR result.

The demo starts with **Korean + English (kor+eng)**. To try the language settings used in the article, select a sample and its language separately.

1. Select **Korean café**, choose **Korean only (kor)** under **Recognition language**, and press **Read receipt**.
2. Select **Japanese store**, choose **Japanese only (jpn)**, and press **Read receipt** again.
3. To compare with the English runs, repeat each sample with **English only (eng)**.

The first run downloads the engine and language data. The demo shows the recognized text, mean confidence, and elapsed time. You can compare your output with the [four recorded runs](results/ocr-runs.json) or choose your own image for the browser to process locally.

## Limits

Two clean, flat, high-contrast, machine-printed images on one browser version do not add up to an accuracy rate for real receipts. Thermal paper fade, skew, folds, phone-camera blur, and multi-column layouts are all absent from this test. Nothing here supports a claim about recognition accuracy in production; it supports a claim about what these two files produced under these settings.

Checked 2026-11-18 (KST).

## License

Test images and result files: CC BY 4.0. Demo code: MIT. See the repository [ATTRIBUTION.md](../../ATTRIBUTION.md).
