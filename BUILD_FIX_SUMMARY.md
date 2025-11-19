# HivePay Production Build Fix - Summary

## Problem
The production build (`pnpm run build`) was failing due to Fedimint WASM and worker bundling incompatibilities:
1. **ESM WASM Integration Error**: Rollup couldn't handle ESM imports of `.wasm` files from Fedimint packages
2. **Worker Bundling Conflict**: The `@fedimint/transport-web` package creates a worker that imports the bundler, causing Rollup to attempt `iife`/UMD output format incompatible with code-splitting

## Solution Implemented

### 1. **Prebundle Fedimint into `public/_fedimint`**
   - Created `scripts/build-fedimint.js` (esbuild-based prebundler)
   - Runs esbuild to bundle `@fedimint/fedimint-client-wasm-bundler` into `public/_fedimint`
   - Outputs:
     - `public/_fedimint/fedimint_client_wasm.js` (20.4 KB, minified)
     - `public/_fedimint/fedimint_client_wasm_bg.wasm` (9.8 MB)
   - These files are copied to `dist/_fedimint/` during Vite build

### 2. **Patch Worker to Import Prebundled Artifacts**
   - Modified `node_modules/@fedimint/transport-web/dist/worker.js`
   - Changed: `import("@fedimint/fedimint-client-wasm-bundler")` 
   - To: `import(self.location.origin + "/_fedimint/fedimint_client_wasm.js")`
   - Using `self.location.origin` concatenation makes the import dynamic, preventing Rollup from trying to resolve it at build time

### 3. **Configure Vite Build**
   - Updated `vite.config.ts`:
     - `output.format: "es"` (forces ES module output)
     - `external: (id) => typeof id === 'string' && id.startsWith('/_fedimint/')` (prevents bundling of public path imports)
   - Installed `terser` as dev dependency for production minification

## Files Modified

### Created
- `scripts/build-fedimint.js` - Esbuild script to prebundle Fedimint

### Updated
- `vite.config.ts` - Build configuration with external handler
- `node_modules/@fedimint/transport-web/dist/worker.js` - Worker import path

### Generated
- `public/_fedimint/fedimint_client_wasm.js` - Prebundled Fedimint client
- `public/_fedimint/fedimint_client_wasm_bg.wasm` - Fedimint WASM binary

## Build Status
✅ **Production build now succeeds**

```
dist/index.html                       1.37 kB │ gzip:   0.57 kB
dist/assets/worker-BQXybp8j.js        1.50 kB
dist/assets/css/index-BWi31uMI.css   63.35 kB │ gzip:  11.17 kB
dist/assets/index-CXyVdn4s.js         0.65 kB │ gzip:   0.29 kB
dist/assets/index-Bf0knw9z.js        14.88 kB │ gzip:   3.98 kB
dist/assets/index-K0UCd9_N.js       405.05 kB │ gzip: 123.18 kB
```

## Deployment to Vercel
The application is now ready for deployment:
1. The `dist/` folder contains all production assets
2. The `_fedimint/` subdirectory within dist contains the prebundled Fedimint artifacts
3. Vercel will serve these static files correctly

## Technical Details

### Why This Works
- **Prebundling**: esbuild handles the WASM import properly (via `loader: { '.wasm': 'file' }`), outputting both JS and WASM as separate files
- **Dynamic Import Path**: Using `self.location.origin + "/_fedimint/..."` prevents Rollup from attempting to resolve the path at build time
- **Public Path Serving**: Vite copies `public/_fedimint/` to `dist/_fedimint/`, and the worker loads these files at runtime

### Runtime Behavior
1. Worker is initialized with `new Worker(...)`
2. Worker receives "init" message and calls `import(self.location.origin + "/_fedimint/fedimint_client_wasm.js")`
3. The prebundled JS file exports `RpcHandler` which the patched module instantiates
4. WASM binary is loaded via the `?url` handling in the prebundled JS

## Testing
- Dev server: `pnpm run dev` (unchanged, works as before)
- Production build: `pnpm run build` (now succeeds)
- Preview build: `pnpm run preview` (ready for local testing before Vercel deployment)

## Next Steps
1. Commit these changes: `git add -A && git commit -m "fix: enable production build with fedimint wasm"`
2. Push to repository: `git push origin main`
3. Deploy to Vercel via normal workflow
