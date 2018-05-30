const path = require("path");
const merge = require("webpack-merge");
const webpack = require("webpack");
const common = require("./webpack.config.js");
const HTMLWebpackPlugin = require("html-webpack-plugin");

module.exports = merge(common, {
    devtool: "source-map",
    plugins: [
        new webpack.DefinePlugin({
            "process.env.NODE_ENV": JSON.stringify("development"),
        }),
        new HTMLWebpackPlugin({
            template: path.join(__dirname, "js", "index.html"),
            filename: "index.html",
            inject: "body",
        }),
    ],
});
