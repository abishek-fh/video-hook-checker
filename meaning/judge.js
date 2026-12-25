// Tells how close an opening line is to a general advert line, inside the viewer's browser. MiniLM, Apache-2.0.
import { pipeline, env } from '../speech/transformers.js';
import { WEIGHTS, BIAS, CUT } from './weights.js';

env.allowRemoteModels = false;
env.allowLocalModels = true;
env.localModelPath = './';
env.useBrowserCache = false;
env.useWasmCache = false;
env.backends.onnx.wasm.wasmPaths = { wasm: new URL('../speech/ort-wasm-simd-threaded.wasm', import.meta.url).href };
env.backends.onnx.wasm.numThreads = 1;

onmessage = async ({ data: line }) => {
    try {
        const read = await pipeline('feature-extraction', 'model', { device: 'wasm', dtype: 'q8' });
        const { data } = await read([line], { pooling: 'mean', normalize: true });
        const sum = WEIGHTS.reduce((total, weight, i) => total + weight * data[i], BIAS);
        postMessage({ plain: 1 / (1 + Math.exp(-sum)) > CUT });
    } catch {
        postMessage({ plain: null });
    }
};
