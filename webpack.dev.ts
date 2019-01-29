import * as path from "path";
import * as merge from "webpack-merge";
import * as webpack from "webpack";
import * as common from "./webpack.config";
import * as HTMLWebpackPlugin from "html-webpack-plugin";
import * as CleanWebpackPlugin from "clean-webpack-plugin";

const devConfig: webpack.Configuration = merge(common, {
    devtool: "source-map",
    output: {
        filename: "[hash].bundle.js",
        path: path.join(__dirname, "build"),
    },
    plugins: [
        new webpack.DefinePlugin({
            "process.env.NODE_ENV": JSON.stringify("development"),
        }),
        new CleanWebpackPlugin(["build"]),
        new HTMLWebpackPlugin({
            template: path.join(__dirname, "js", "index.html"),
            filename: "index.html",
            inject: "body",
        }),
    ],
});

export default devConfig;
