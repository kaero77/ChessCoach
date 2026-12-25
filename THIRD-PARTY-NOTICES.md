## Screenshot recognition

ChessCoach uses `@scoriiu/fenshot` (version 0.1.6) for local screenshot-to-FEN recognition. The package and its `chess-tiles-v2` model are distributed under the MIT License. Source: https://github.com/scoriiu/fenshot

Copyright (c) 2026 Danubian Research AG (kibitzo.com)

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## Stockfish.js

ChessCoach bundles the Stockfish.js 19.0.2 lite single-threaded WebAssembly engine from https://github.com/nmrugg/stockfish.js, licensed under GPL-3.0. The engine license is bundled at `dist/engine/GPL-3.0.txt`. Corresponding source and build instructions are available at https://github.com/nmrugg/stockfish.js/tree/v19.0.2.

Stockfish is a separate engine process communicating over UCI. It is not linked into the ChessCoach application code.
