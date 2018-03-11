const merge = require('webpack-merge');
const webpack = require('webpack');
const common = require('./webpack.config.js');
const MinifyPlugin = require("babel-minify-webpack-plugin");
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = merge(common, {
    plugins: [
        new MinifyPlugin(),
        new webpack.DefinePlugin({
            'process.env.NODE_ENV': JSON.stringify('production')
        }),
        new CopyWebpackPlugin([
            'js/manifest.json',
            'favicon.png'
        ])
    ]
});
