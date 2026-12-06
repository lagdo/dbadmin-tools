import path from 'node:path';
import { fileURLToPath } from 'node:url';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import CssMinimizerPlugin from 'css-minimizer-webpack-plugin';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const version = '0.16.0';
const createConfig = (isMinified) => ({
    // Give each configuration a distinct name
    name: isMinified ? 'minified' : 'unminified',
    // Wait for the unminified build to finish before starting the minified one
    dependencies: isMinified ? ['unminified'] : [],

    mode: 'production',
    performance: {
        hints: 'error',
        maxEntrypointSize: 1500000,
        maxAssetSize: 1500000,
    },
    module: {
        rules: [
            {
                test: /\.js$/i,
                sideEffects: true,
            },
            {
                test: /\.css$/i,
                // Extract CSS into separate files instead of injecting it into JS
                use: [MiniCssExtractPlugin.loader, 'css-loader'],
            },
        ],
    },
    entry: {
        cm: './assets/dbadmin/editor/cm.js',
        ace: './assets/dbadmin/editor/ace.js',
        [`dbadmin-${version}`]: [
            './assets/dbadmin/app/layout.css',
            './assets/dbadmin/app/styles.css',
            './assets/dbadmin/app/table.css',
            './assets/dbadmin/app/spin.css',
            './assets/dbadmin/app/script.js',
            // './assets/dbadmin/app/spin.js',
            './assets/dbadmin/editor/index.js',
        ],
    },
    output: {
        filename: isMinified ? '[name].min.js' : '[name].js',
        // Output directory
        path: path.resolve(__dirname, 'assets/dbadmin/dist'),
        // Clean the dist folder only on the first build pass
        clean: !isMinified,
    },
    plugins: [
        // Extrait tout le CSS dans un seul fichier
        new MiniCssExtractPlugin({
            // Generate one CSS file per entry point
            filename: isMinified ? '[name].min.css' : '[name].css',
        }),
    ],
    optimization: {
        // Enable or disable minification based on the build pass
        minimize: isMinified,
        minimizer: [
            // Keep Webpack's default JS minimizer (Terser)
            '...',
            // Minify extracted CSS files
            new CssMinimizerPlugin(),
        ],
    },
});

export default [
    createConfig(false),
    createConfig(true),
];
