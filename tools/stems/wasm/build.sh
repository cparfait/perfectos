#!/bin/sh
# SPDX-License-Identifier: AGPL-3.0-only
# Perfect'OS: the stem separator for the browser (stems_wasm.c), as src/melodee/web/static/stems-engine.js (the
# WebAssembly inside it), which the web page's Song to Kit runs in workers. Run in Emscripten's image, from the repo:
#   docker run --rm -v "$PWD:/src" -w /src emscripten/emsdk:4.0.10 sh tools/stems/wasm/build.sh
# SpleeterRT's sources come from build/deps/spleeterrt (src/melodee/dependencies.py), as for tools/stems/build.py.
set -e
SP=build/deps/spleeterrt/Executable
OUT=build/stems-wasm
mkdir -p "$OUT/include"
printf '#include "cblas.h"\n' > "$OUT/include/mkl.h"
emcc -O3 -msimd128 -w \
    -I"$OUT/include" -Itools/stems/wasm -I"$SP" \
    "$SP/spleeter.c" "$SP/gemm.c" "$SP/im2col_dilated.c" "$SP/codelet.c" "$SP/stftFix.c" \
    tools/stems/wasm/wasm_blas.c tools/stems/wasm/stems_wasm.c \
    -sMODULARIZE=1 -sEXPORT_NAME=PerfectStems -sENVIRONMENT=worker,node -sSINGLE_FILE=1 \
    -sALLOW_MEMORY_GROWTH=1 -sMAXIMUM_MEMORY=4GB -sINITIAL_MEMORY=64MB -sSTACK_SIZE=4MB \
    -sEXPORTED_FUNCTIONS=_malloc,_free \
    -sEXPORTED_RUNTIME_METHODS=HEAPF32,HEAPU16 \
    -o src/melodee/web/static/stems-engine.js
ls -l src/melodee/web/static/stems-engine.js
