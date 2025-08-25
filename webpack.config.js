const path = require("path");
const CopyPlugin = require("copy-webpack-plugin");

// const entrypoints = require('./entrypoint-nl.js');
module.exports = {
  module: {
    rules: [
      {
        test: /\.s[ac]ss$/i,
        use: [
          // Creates `style` nodes from JS strings
          "style-loader",
          // Translates CSS into CommonJS
          "css-loader",
          // Compiles Sass to CSS
          "sass-loader",
        ],
      },
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: [
              ['@babel/preset-env', {
                "targets": "defaults"
              }],
              '@babel/preset-react'
            ]
          }
        }
      },
    ],
  },
  resolve: {
    extensions: [".js", ".jsx"]
  },
  watch: false,
  watchOptions: {
    ignored: "**/node_modules",
  },
  plugins: [
    new CopyPlugin({
      patterns: [
        { from: "./src/pepsodent-id-id/assets", to: "./assets" },
      ],
    }),
  ],
  entry: {
    // gum-check-tool id entry//
    "pepsodent-form": "./src/pepsodent-id-id/pepsodent-id/index.js",

    // gum-check-tool vn entry//
     "pepsodent-form-vn": "./src/pepsodent-vn-vn/pepsodent-vn/index.js",
    // Recipie user Q&A related //
  },
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "[name].min.js",
    clean: true,
  },
};
