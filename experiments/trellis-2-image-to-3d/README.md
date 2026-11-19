# TRELLIS.2 image to 3D — the exported GLB from one run

Material behind [TRELLIS.2 Explained: Turn a Product Photo into a 3D Model](https://ai.veganmore.net/trellis-2-product-photo-3d-model/).

One photograph in, one GLB out, inspected from six angles. The interesting part is not that it works — it is which parts of the object came from the photo and which parts the model invented.

## Files

| File | What it is |
| --- | --- |
| [`model/sneaker-generated.glb`](model/sneaker-generated.glb) | The file exported by the official demo, unmodified (9,660,904 bytes) |
| [`input/sneaker-input.webp`](input/sneaker-input.webp) | The image that was used as input, resized to 512 × 384 |
| [`input/sneaker-input-original.jpg`](input/sneaker-input-original.jpg) | The untouched source photograph, for comparison |
| [`renders/sneaker-side.png`](renders/sneaker-side.png) | The exported GLB rendered from the side the photo shows |
| [`renders/sneaker-sole.png`](renders/sneaker-sole.png) | The same GLB rendered from below |
| [`viewer.html`](viewer.html) | A page that loads the GLB so you can rotate it yourself |

## The run

- Model: `microsoft/TRELLIS.2-4B` in the public hosted Space: <https://huggingface.co/spaces/microsoft/TRELLIS.2>
- Space snapshot: `ebf60b20fc5a4607f90a1c11c0aab0ceeda5429d`
- Settings: resolution **512**, seed **0** with randomization off, decimation target **300,000**, texture size **1,024**
- Output written to `sample_2026-11-17T045856.129.glb` by the Space, downloaded, and renamed here

An earlier anonymous attempt was stopped by the Space's GPU quota before it produced anything, so this is a single successful run, not a success rate.

### What the file contains

| Property | Value |
| --- | --- |
| Size | 9,660,904 bytes |
| SHA-256 | `6d7d080fb2a3e752045b22125b68a5e67bae28399bd11aa8211403804bb21ea5` |
| Meshes / primitives | 1 / 1 |
| Triangles | 285,438 (from the index count) |
| Position entries | 188,012 stored accessor entries, not a count of welded vertices |
| Attributes | `POSITION`, `NORMAL`, `TEXCOORD_0` |
| Embedded images | 2, `image/webp` (`EXT_texture_webp`) |
| Material | One PBR material, `doubleSided: false`, `alphaMode: OPAQUE` |
| Bounds | ≈ 0.378 × 0.434 × 1.003 scene units — normalized extents, not shoe measurements |

## What the renders show

Checked in `@google/model-viewer` 4.1.0, six views, no page errors:

- The white upper, the green heel panel, and the laces are recognisable and in the right places.
- **The autograph on the side does not survive.** It becomes a cluster of broken dark marks — the shape is not readable as writing. Similar marks also appear on the opposite face, which the photo never saw.
- The sole has a dense, irregular tread pattern that the photograph gives no information about. It looks plausible; it is invented.
- The back of the heel and the interior are generated surfaces for the same reason.

## Run the viewer

```bash
cd ai-tool-radar-labs
python3 -m http.server 8000
# open http://localhost:8000/experiments/trellis-2-image-to-3d/viewer.html
```

Drag to orbit, scroll to zoom. The page uses `@google/model-viewer` from a CDN and loads the local GLB, so it needs the local server rather than a `file://` path.

You can also drop the GLB into any glTF viewer, or into <https://modelviewer.dev/editor/>.

## Limits — read before reusing the asset

- One input, one output. A second run with a different photo, a different seed, or the texture size raised to 2,048 would look different, and none of that was tested here.
- Hidden surfaces cannot be checked against reality: the source is a single side photograph, so "is the sole correct" has no answer, only "is it plausible".
- No watertightness, printability, or scale test was run. The bounding box is a normalized scene extent; do not read centimetres out of it. If you plan to print the mesh, repair and measure it first.
- No inference-time or success-rate measurement. The GPU quota blocked the first attempt, and the successful run's wall-clock time was not recorded.
- The mesh is a reproduction of a branded shoe from a photograph. Any reuse of the shape, the branding, or the signature raises rights questions of its own. The input photograph's licence does not license the product design.

Checked 2026-11-17 (KST).

## Attribution

Input photograph: *Adidas Stan Smiths sneaker* by **Jason V (jmv)**, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Adidas_Stan_Smiths_sneaker.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). It was resized and converted to WebP; the original is kept alongside it. The GLB and the two renders are outputs generated from that photograph for this test.

TRELLIS.2 is Microsoft's model: <https://github.com/microsoft/TRELLIS.2>. This repository is not affiliated with Microsoft.
