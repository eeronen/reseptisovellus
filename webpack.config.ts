import { join } from "path";
import * as CopyWebpackPlugin from "copy-webpack-plugin";
import * as ExtractTextWebpackPlugin from "extract-text-webpack-plugin";
import { Configuration } from "webpack";

const config: Configuration = {
    entry: join(__dirname, "js", "index.tsx"),
    output: {
        filename: "[hash].bundle.js",
        path: join(__dirname, "build"),
    },
    module: {
        rules: [
            {
                test: /\.(jsx?)$/,
                exclude: /node_modules/,
                loader: "babel-loader",
            },
            {
                test: /\.tsx?$/,
                loaders: ["babel-loader", "ts-loader"],
                exclude: /node_modules/,
            },
            {
                test: /\.scss$/,
                exclude: /node_modules/,
                use: ExtractTextWebpackPlugin.extract({
                    fallback: "style-loader",
                    use: ["css-loader", "sass-loader"],
                }),
            },
            {
                test: /\.(png|svg|jpg|gif)$/,
                exclude: /\.inline\.svg/,
                use: [
                    {
                        loader: "file-loader",
                        options: {
                            name: join("assets", "[hash].[ext]"),
                        },
                    },
                ],
            },
            {
                test: /\.inline\.svg/,
                loader: "svg-react-loader",
            },
        ],
    },
    plugins: [
        new ExtractTextWebpackPlugin("[hash].styles.css"),
        new CopyWebpackPlugin([
            join("js", "manifest.json"),
            "favicon.png",
            {
                from: join("js", "assets", "PWA-icon.png"),
                to: "assets",
            },
            {
                from: join("js", "api"),
                to: "api",
            },
        ]),
    ],
    resolve: {
        extensions: [".js", ".jsx", ".ts", ".tsx", ".scss"],
    },
};

export default config;
