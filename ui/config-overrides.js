const webpack = require('webpack');
module.exports = function override(config) {
    const fallback = config.resolve.fallback || {};
    Object.assign(fallback, {
        "crypto": require.resolve("crypto-browserify"),
        "stream": require.resolve("stream-browserify"),
        "assert": require.resolve("assert"),
        "http": require.resolve("stream-http"),
        "https": require.resolve("https-browserify"),
        "os": require.resolve("os-browserify"),
        "url": require.resolve("url")
    })
		config.resolve.fallback = fallback;
		config.resolve.fallback = { "path": false }
    config.plugins = (config.plugins || []).concat([
        new webpack.ProvidePlugin({
            process: 'process/browser',
            Buffer: ['buffer', 'Buffer']
        })
    ])
    config.module.rules.push({
        test: /\.m?js/,
        resolve: {
            fullySpecified: false
        }
    })
    return config;
}

// react-scripts 5 bundles a Jest version whose resolver doesn't understand
// react-router v7's package.json "exports" map, so `react-router/dom` fails
// to resolve under test. Map it to the CJS build explicitly: Node 22's
// require.resolve prefers the "module-sync" (ESM) condition here, which
// Jest cannot parse, so the path is built from the package root instead.
const path = require('path');
module.exports.jest = function (config) {
    config.moduleNameMapper = {
        ...config.moduleNameMapper,
        '^react-router/dom$': path.join(
            path.dirname(require.resolve('react-router/package.json')),
            'dist/development/dom-export.js'
        )
    };
    return config;
}