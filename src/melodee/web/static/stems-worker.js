// SPDX-License-Identifier: AGPL-3.0-only
// Perfect'OS: a worker of the page's stem separator (songkit.js), on stems-engine.js (tools/stems/wasm/stems_wasm.c).
// Either one of the four networks ("net": its weights, then a mask for each run's levels), or the coordinator
// ("piece": a piece of the song's spectrum and its runs' levels; "mask": a network's mask back; "stems": the four).
"use strict";
importScripts("/stems-engine.js");
let engine = null, queue = Promise.resolve();

async function handle(m) {
  if (!engine) engine = await PerfectStems();
  const e = engine;
  if (m.type === "net") {
    const count = e._nw_weight_count(), at = e._nw_halves();
    e.HEAPU16.set(new Uint16Array(m.halves, 0, count), at >> 1);
    postMessage({type: "ready", ok: !!e._nw_load()});
  } else if (m.type === "run") {
    const at = e._nw_level(m.best) >> 2;
    e.HEAPF32.set(m.level, at);
    const q = e._nw_run() >> 2;
    const mask = e.HEAPF32.slice(q, q + m.level.length);
    postMessage({type: "mask", run: m.run, net: m.net, mask}, [mask.buffer]);
  } else if (m.type === "piece") {
    const n = m.left.length, at = e._co_input(n, m.best) >> 2;
    e.HEAPF32.set(m.left, at);
    e.HEAPF32.set(m.right, at + n);
    const runs = e._co_analyse(), values = e._co_values(), levels = [];
    for (let r = 0; r < runs; r++) { const q = e._co_level(r) >> 2; levels.push(e.HEAPF32.slice(q, q + values)); }
    postMessage({type: "runs", runs, levels}, levels.map(l => l.buffer));
  } else if (m.type === "mask") {
    const at = e._co_mask(m.run, m.net) >> 2; // first: it allocates, and memory that grows takes a new view
    e.HEAPF32.set(m.mask, at);
    e._co_mask_in(m.run);
  } else if (m.type === "stems") {
    const stems = [];
    for (let s = 0; s < 4; s++) {
      const q = e._co_stem(s) >> 2;
      if (!q) { postMessage({type: "error", error: "stem"}); return; }
      stems.push(e.HEAPF32.slice(q, q + 2 * m.frames));
    }
    e._co_end();
    postMessage({type: "stems", stems}, stems.map(s => s.buffer));
  }
}
onmessage = ev => { queue = queue.then(() => handle(ev.data)).catch(err => postMessage({type: "error", error: String(err)})); };
