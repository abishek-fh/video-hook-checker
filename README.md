# Video hook checker

A web page that checks the hook and script of a short social video. The video, its sound and the script stay on the device.

## Open-source parts in `speech/`

| Part | Licence |
| --- | --- |
| [Transformers.js](https://github.com/huggingface/transformers.js) (`transformers.js`), changed to load its runtime from `./ort.js` | [Apache 2.0](licenses/transformers.js.txt) |
| [ONNX Runtime Web](https://github.com/microsoft/onnxruntime) (`ort.js`, `ort-wasm-simd-threaded.wasm`) | [MIT](licenses/onnxruntime.txt) |
| [Whisper](https://github.com/openai/whisper) tiny.en speech model, converted to ONNX (`model/`) | [MIT](licenses/whisper.txt) |

## Open-source parts in `screen/`

These read the words shown at the end of the video, on the device.

| Part | Licence |
| --- | --- |
| [Tesseract.js](https://github.com/naptha/tesseract.js) 7.0.0 (`tesseract.esm.min.js`, `worker.min.js`), changed only to remove the source map links | [Apache 2.0](licenses/tesseract.txt) |
| [Tesseract](https://github.com/tesseract-ocr/tesseract) (`tesseract-core-simd-lstm.wasm.js`) and its English data (`eng.traineddata.gz`) | [Apache 2.0](licenses/tesseract.txt) |

## Open-source parts in `meaning/`

These compare the opening line with lines marked weak or strong, on the device. The result only adds a warning.

| Part | Licence |
| --- | --- |
| [all-MiniLM-L6-v2](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2) language model, converted to ONNX by [Xenova](https://huggingface.co/Xenova/all-MiniLM-L6-v2) (`model/`) | [Apache 2.0](licenses/minilm.txt) |

## Brand look, in `look/`

These check the logo, colours and font on the last screen, on the device. The logo shapes belong to their brands. A last screen in clearly wrong colours turns the ending to "Nearly". The logo and font are suggestions only.

| Part | Licence |
| --- | --- |
| [Lato](https://www.latofonts.com/) Regular, Bold and Black (`lato-*.ttf`) | [SIL Open Font License 1.1](licenses/lato.txt) |
