const esbuild = require('esbuild');
const path = require('path');
const fs = require('fs');

(async () => {
    try {
        const outdir = path.resolve(__dirname, '../public/_fedimint');
        if (!fs.existsSync(outdir)) fs.mkdirSync(outdir, { recursive: true });

        await esbuild.build({
            entryPoints: [path.resolve(__dirname, '../node_modules/@fedimint/fedimint-client-wasm-bundler/fedimint_client_wasm.js')],
            bundle: true,
            format: 'esm',
            outdir: outdir,
            publicPath: '/_fedimint',
            assetNames: '[name]',
            splitting: false,
            write: true,
            minify: true,
            logLevel: 'info',
            loader: {
                '.wasm': 'file'
            }
        });

        console.log('Fedimint bundle created in public/_fedimint');
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
})();
