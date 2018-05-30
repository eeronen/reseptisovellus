const path = require("path");
const merge = require("webpack-merge");
const webpack = require("webpack");
const common = require("./webpack.config.js");
const MinifyPlugin = require("babel-minify-webpack-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");
const CleanWebpackPlugin = require("clean-webpack-plugin");
const HTMLWebpackPlugin = require("html-webpack-plugin");

module.exports = merge(common, {
    plugins: [
        new MinifyPlugin(),
        new webpack.DefinePlugin({
            "process.env.NODE_ENV": JSON.stringify("production"),
        }),
        new CopyWebpackPlugin([
            path.join("js", "manifest.json"),
            "favicon.png",
            {
                from: path.join("js", "assets", "PWA-icon.png"),
                to: "assets",
            },
        ]),
        new CleanWebpackPlugin(["build"]),
        new HTMLWebpackPlugin({
            template: path.join(__dirname, "js", "index.html"),
            filename: "index.html",
            inject: "body",
        }),
    ],
});
