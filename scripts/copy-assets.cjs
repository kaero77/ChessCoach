const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const publicDir = path.join(root, "public");
function copy(source, destination) {
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(source, destination);
}

const stockfishDir = path.dirname(require.resolve("stockfish"));
const engineFiles = ["stockfish-19-lite-single.js", "stockfish-19-lite-single.wasm"];
for (const file of engineFiles) {
  copy(path.join(stockfishDir, "bin", file), path.join(publicDir, "engine", file));
}
copy(path.join(stockfishDir, "Copying.txt"), path.join(publicDir, "engine", "GPL-3.0.txt"));

const fenshotModel = path.join(root, "node_modules", "@scoriiu", "fenshot", "model", "chess-tiles-v2.onnx");
copy(fenshotModel, path.join(publicDir, "models", "chess-tiles-v2.onnx"));

const ortEntry = require.resolve("onnxruntime-web");
const ortEntryDir = path.dirname(ortEntry);
const ortDir = path.basename(ortEntryDir) === "dist" ? ortEntryDir : path.join(ortEntryDir, "dist");
for (const file of ["ort-wasm-simd-threaded.mjs", "ort-wasm-simd-threaded.wasm"]) {
  copy(path.join(ortDir, file), path.join(publicDir, "ort", file));
}
console.log("Copied local Stockfish, screenshot model, and ONNX runtime assets.");
