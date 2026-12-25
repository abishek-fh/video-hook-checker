// Turns speech into timed lines inside the viewer's browser. Whisper tiny (English), Apache-2.0.
import { pipeline, env } from './transformers.js';

const here = new URL('./', import.meta.url).href;
env.allowRemoteModels = false;
env.allowLocalModels = true;
env.localModelPath = './';
env.useBrowserCache = false;
env.useWasmCache = false;
env.backends.onnx.wasm.wasmPaths = { wasm: here + 'ort-wasm-simd-threaded.wasm' };
env.backends.onnx.wasm.numThreads = 1;

let model;
const load = () =>
    (model ??= pipeline('automatic-speech-recognition', 'model', {
        device: 'wasm',
        dtype: 'q8',
        progress_callback: (p) => p.status === 'progress' && postMessage({ type: 'load', file: p.file, loaded: p.loaded, total: p.total })
    }).catch((e) => {
        model = null;
        throw e;
    }));

onmessage = async ({ data: { id, pcm } }) => {
    try {
        const hear = await load();
        postMessage({ type: 'hearing', id });
        const r = await hear(pcm, { return_timestamps: true, chunk_length_s: 30, stride_length_s: 5 });
        postMessage({ type: 'done', id, lines: r.chunks.map((c) => ({ at: c.timestamp[0], text: c.text })) });
    } catch (e) {
        postMessage({ type: 'fail', id, message: String(e?.message || e) });
    }
};
