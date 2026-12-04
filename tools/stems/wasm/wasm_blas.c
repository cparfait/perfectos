// SPDX-License-Identifier: AGPL-3.0-only
// Perfect'OS: cblas_sgemm for the browser build of the stem separator (tools/stems/wasm/build.sh), row-major only,
// on WebAssembly SIMD: B packed a panel of 16 columns at a time, C worked out 4 rows by 16 columns in registers.
// A transposed operand is first copied untransposed (SpleeterRT asks for A^T in its transposed convolutions).
#include "cblas.h"
#include <stdlib.h>
#include <string.h>
#include <wasm_simd128.h>

enum { NR = 16, MR = 4 };

static float* transposed(const float* x, int rows, int cols, int ld) { // x is rows x cols (stride ld): its transpose
    float* t = (float*)malloc((size_t)rows * cols * sizeof(float));
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++) t[(size_t)c * rows + r] = x[(size_t)r * ld + c];
    return t;
}

// C (m x n) += alpha * A (m x k) * B (k x n), all untransposed.
static void gemm_nn(int m, int n, int k, float alpha, const float* a, int lda, const float* b, int ldb, float* c, int ldc) {
    float* panel = (float*)aligned_alloc(16, (size_t)k * NR * sizeof(float));
    const v128_t va = wasm_f32x4_splat(alpha);
    for (int j0 = 0; j0 < n; j0 += NR) {
        const int w = n - j0 < NR ? n - j0 : NR;
        for (int p = 0; p < k; p++) { // the panel: B's rows p, columns j0..j0+15, zeros past n
            float* row = panel + (size_t)p * NR;
            memcpy(row, b + (size_t)p * ldb + j0, (size_t)w * sizeof(float));
            for (int x = w; x < NR; x++) row[x] = 0;
        }
        int i = 0;
        for (; i + MR <= m; i += MR) {
            v128_t acc[MR][4];
            for (int r = 0; r < MR; r++)
                for (int q = 0; q < 4; q++) acc[r][q] = wasm_f32x4_splat(0);
            const float* a0 = a + (size_t)i * lda;
            for (int p = 0; p < k; p++) {
                const float* row = panel + (size_t)p * NR;
                const v128_t b0 = wasm_v128_load(row), b1 = wasm_v128_load(row + 4), b2 = wasm_v128_load(row + 8), b3 = wasm_v128_load(row + 12);
                for (int r = 0; r < MR; r++) {
                    const v128_t s = wasm_f32x4_splat(a0[(size_t)r * lda + p]);
                    acc[r][0] = wasm_f32x4_add(acc[r][0], wasm_f32x4_mul(s, b0));
                    acc[r][1] = wasm_f32x4_add(acc[r][1], wasm_f32x4_mul(s, b1));
                    acc[r][2] = wasm_f32x4_add(acc[r][2], wasm_f32x4_mul(s, b2));
                    acc[r][3] = wasm_f32x4_add(acc[r][3], wasm_f32x4_mul(s, b3));
                }
            }
            for (int r = 0; r < MR; r++) {
                float* out = c + (size_t)(i + r) * ldc + j0;
                if (w == NR) {
                    for (int q = 0; q < 4; q++)
                        wasm_v128_store(out + 4 * q, wasm_f32x4_add(wasm_v128_load(out + 4 * q), wasm_f32x4_mul(va, acc[r][q])));
                } else {
                    float tmp[NR];
                    for (int q = 0; q < 4; q++) wasm_v128_store(tmp + 4 * q, acc[r][q]);
                    for (int x = 0; x < w; x++) out[x] += alpha * tmp[x];
                }
            }
        }
        for (; i < m; i++) { // the last rows
            float tmp[NR] = {0};
            const float* ar = a + (size_t)i * lda;
            for (int p = 0; p < k; p++) {
                const float s = ar[p];
                const float* row = panel + (size_t)p * NR;
                for (int x = 0; x < NR; x++) tmp[x] += s * row[x];
            }
            float* out = c + (size_t)i * ldc + j0;
            for (int x = 0; x < w; x++) out[x] += alpha * tmp[x];
        }
    }
    free(panel);
}

void cblas_sgemm(enum CBLAS_ORDER order, enum CBLAS_TRANSPOSE ta, enum CBLAS_TRANSPOSE tb, int m, int n, int k, float alpha,
                 const float* a, int lda, const float* b, int ldb, float beta, float* c, int ldc) {
    (void)order; // row-major: all SpleeterRT asks for
    for (int i = 0; i < m; i++) {
        float* row = c + (size_t)i * ldc;
        if (beta == 0.0f) memset(row, 0, (size_t)n * sizeof(float));
        else if (beta != 1.0f) for (int j = 0; j < n; j++) row[j] *= beta;
    }
    float *at = NULL, *bt = NULL;
    if (ta == CblasTrans) { at = transposed(a, k, m, lda); a = at; lda = k; }   // A stored k x m
    if (tb == CblasTrans) { bt = transposed(b, n, k, ldb); b = bt; ldb = n; }   // B stored n x k
    gemm_nn(m, n, k, alpha, a, lda, b, ldb, c, ldc);
    free(at);
    free(bt);
}
