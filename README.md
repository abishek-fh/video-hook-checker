# Video hook checker

A web page that checks the hook and script of a short social video. The video, its sound and the script stay on the device.

## Open-source parts in `speech/`

| Part | Licence |
| --- | --- |
| [Transformers.js](https://github.com/huggingface/transformers.js) (`transformers.js`), changed to load its runtime from `./ort.js` | [Apache 2.0](licenses/transformers.js.txt) |
| [ONNX Runtime Web](https://github.com/microsoft/onnxruntime) (`ort.js`, `ort-wasm-simd-threaded.wasm`) | [MIT](licenses/onnxruntime.txt) |
| [Whisper](https://github.com/openai/whisper) tiny.en speech model, converted to ONNX (`model/`) | [MIT](licenses/whisper.txt) |
