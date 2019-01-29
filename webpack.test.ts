import * as path from "path";
import * as merge from "webpack-merge";
import * as webpack from "webpack";
import * as common from "./webpack.config";
import * as MinifyPlugin from "babel-minify-webpack-plugin";
import * as CleanWebpackPlugin from "clean-webpack-plugin";
import * as HTMLWebpackPlugin from "html-webpack-plugin";
import { Configuration } from "webpack";

const testConfig: Configuration = merge(common, {
    plugins: [
        new MinifyPlugin(),
        new webpack.DefinePlugin({
            "process.env.NODE_ENV": JSON.stringify("dev"),
            "process.env.TEST_ENV": JSON.stringify(true),
        }),
        new CleanWebpackPlugin(["build"]),
        new HTMLWebpackPlugin({
            template: path.join(__dirname, "js", "index.html"),
            filename: "index.html",
            inject: "body",
        }),
    ],
});

export default testConfig;
