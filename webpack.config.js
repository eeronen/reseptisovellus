const path = require("path");
const ExtractTextWebpackPlugin = require("extract-text-webpack-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");

module.exports = {
    entry: path.join(__dirname, "js", "index.js"),
    output: {
        filename: "[hash].bundle.js",
        path: path.join(__dirname, "build"),
    },
    module: {
        loaders: [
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
                            name: path.join("assets", "[hash].[ext]"),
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
            path.join("js", "manifest.json"),
            "favicon.png",
            {
                from: path.join("js", "assets", "PWA-icon.png"),
                to: "assets",
            },
            {
                from: path.join("js", "api"),
                to: "api"
            }
        ])
    ],
    resolve: {
        extensions: [".js", ".jsx", ".ts", ".tsx", ".scss"],
    },
};
