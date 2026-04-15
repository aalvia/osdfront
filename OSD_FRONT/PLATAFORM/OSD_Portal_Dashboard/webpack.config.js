const HtmlWebPackPlugin = require("html-webpack-plugin");
const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");
const path = require('path');
const deps = require("./package.json").dependencies;
const printCompilationMessage = require('./compilation.config.js');
const dotenv = require('dotenv');
dotenv.config();
const webpack = require('webpack');

const APP_IP = process.env.REACT_APP_DASHBOARD
const APP_LIBRARY = process.env.REACT_APP_LIBRARY
const APP_UI_COMPONENTS = process.env.REACT_APP_UI_COMPONENTS
const PORT_MAIN = process.env.REACT_APP_PORT_DASHBOARD
const WEBPACK_CONFIG_PROTOCOL = process.env.REACT_APP_WEBPACK_CONFIG_PROTOCOL

module.exports = (_, argv) => {

    const envVariables = Object.keys(process.env).reduce((acc, key) => {
        acc[key] = JSON.stringify(process.env[key]);
        return acc;
    }, {});

    return {
        output: {
            publicPath: `${WEBPACK_CONFIG_PROTOCOL}://${APP_IP}/`,
            filename: '[name].[fullhash].js',
            chunkFilename: '[name].[contenthash].js',
            path: path.resolve(__dirname, 'dist'),
            clean: true,
        },

        resolve: {
            extensions: [".tsx", ".ts", ".jsx", ".js", ".json"],
        },

        devServer: {
            port: PORT_MAIN,
            hot: true,
            liveReload: true,
            historyApiFallback: true,
            watchFiles: [path.resolve(__dirname, 'src')],
            onListening: function (devServer) {
                const port = devServer.server.address().port

                printCompilationMessage('compiling', port)

                devServer.compiler.hooks.done.tap('OutputMessagePlugin', (stats) => {
                    setImmediate(() => {
                        if (stats.hasErrors()) {
                            printCompilationMessage('failure', port)
                        } else {
                            printCompilationMessage('success', port)
                        }
                    })
                })
            }
        },

        module: {
            rules: [
                {
                    test: /\.json$/,
                    type: 'json',
                    use: 'json-loader'
                },
                {
                    test: /\.m?js/,
                    type: "javascript/auto",
                    resolve: {
                        fullySpecified: false,
                    },
                },
                {
                    test: /\.(css|s[ac]ss)$/i,
                    use: ["style-loader", "css-loader", "postcss-loader", "sass-loader"],
                },
                {
                    test: /\.(ts|tsx|js|jsx)$/,
                    exclude: /node_modules/,
                    use: {
                        loader: "babel-loader",
                        options: {
                            presets: [
                                "@babel/preset-typescript",
                                "@babel/preset-env",
                            ]
                        }
                    },
                },
                {
                    test: /\.(png|jpe?g|gif|svg)$/,
                    use: [
                        {
                            loader: 'file-loader',
                            options: {
                                name: '[path][name].[ext]',
                            },
                        },
                    ],
                },
                {
                    test: /\.(png|jpe?g|gif|svg)$/,
                    use: [
                        {
                            loader: 'url-loader',
                            options: {
                                name: '[path][name].[ext]',
                            },
                        },
                    ],
                },
            ],
        },

        plugins: [
            new webpack.DefinePlugin({
                'process.env': envVariables,
            }),
            new ModuleFederationPlugin({
                name: "dashboard",
                filename: "remoteEntry.js",
                remotes: {
                    services: `services@${WEBPACK_CONFIG_PROTOCOL}://${APP_LIBRARY}/remoteEntry.js`,
                    ui_components: `ui_components@${WEBPACK_CONFIG_PROTOCOL}://${APP_UI_COMPONENTS}/remoteEntry.js`,
                },
                exposes: {
                    "./power-bi.page": "./src/app/presentation",
                    "./announcement.page": "./src/app/presentation/pages/announcement/announcement.page",
                },
                shared: {
                    ...deps,
                    react: {
                        singleton: true,
                        requiredVersion: deps.react,
                    },
                    "react-dom": {
                        singleton: true,
                        requiredVersion: deps["react-dom"],
                    },
                    'shared-types': {
                        singleton: true,
                        requiredVersion: "1.0.0",
                    }
                },
            }),
            new HtmlWebPackPlugin({
                template: "./src/index.html",
            })
        ],
    }
};
