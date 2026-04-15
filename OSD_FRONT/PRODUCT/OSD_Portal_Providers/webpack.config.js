const HtmlWebPackPlugin = require('html-webpack-plugin');
const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');
const path = require('path');
const deps = require('./package.json').dependencies;
const printCompilationMessage = require('./compilation.config.js');
const dotenv = require('dotenv');
dotenv.config();
const webpack = require('webpack');

const fs = require('fs');

const mainEnvPath = path.resolve(__dirname, '.env');
const libraryEnvPath = path.resolve(__dirname, 'node_modules/library-generic/.env');
const uiEnvPath = path.resolve(__dirname, 'node_modules/ui-components/.env');

const mainEnv = fs.existsSync(mainEnvPath) ? dotenv.parse(fs.readFileSync(mainEnvPath)) : {};
const libraryEnv = fs.existsSync(libraryEnvPath) ? dotenv.parse(fs.readFileSync(libraryEnvPath)) : {};
const uiEnv = fs.existsSync(uiEnvPath) ? dotenv.parse(fs.readFileSync(uiEnvPath)) : {};

const mergedEnv = { ...uiEnv, ...libraryEnv, ...mainEnv };

for (const [key, value] of Object.entries(mergedEnv)) {
    if (!process.env[key]) {
        process.env[key] = value;
    }
}

const APP_IP = process.env.REACT_APP_PROVIDERS;
const PORT_MAIN = process.env.REACT_APP_PORT_PROVIDERS;
const WEBPACK_CONFIG_PROTOCOL = process.env.REACT_APP_WEBPACK_CONFIG_PROTOCOL;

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
            extensions: ['.tsx', '.ts', '.jsx', '.js', '.json'],
        },
        devServer: {
            port: PORT_MAIN,
            hot: true,
            liveReload: true,
            historyApiFallback: true,
            watchFiles: [path.resolve(__dirname, 'src')],
            onListening: function (devServer) {
                const port = devServer.server.address().port;
                printCompilationMessage('compiling', port);
                devServer.compiler.hooks.done.tap('OutputMessagePlugin', (stats) => {
                    setImmediate(() => {
                        if (stats.hasErrors()) {
                            printCompilationMessage('failure', port);
                        } else {
                            printCompilationMessage('success', port);
                        }
                    });
                });
            },
        },
        module: {
            rules: [
                {
                    test: /\.json$/,
                    type: 'json',
                    use: 'json-loader',
                },
                {
                    test: /\.m?js/,
                    type: 'javascript/auto',
                    resolve: {
                        fullySpecified: false,
                    },
                },
                {
                    test: /\.(css|s[ac]ss)$/i,
                    use: ['style-loader', 'css-loader', 'postcss-loader', 'sass-loader'],
                },
                {
                    test: /\.(ts|tsx|js|jsx)$/,
                    exclude: /node_modules/,
                    use: {
                        loader: 'babel-loader',
                        options: {
                            presets: ['@babel/preset-typescript', '@babel/preset-react', '@babel/preset-env'],
                        },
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
                name: 'providers',
                filename: 'remoteEntry.js',
                remotes: {},
                exposes: {
                    './cycles.page': './src/app/presentation',
                    './managements.page': './src/app/presentation',
                },
                shared: {
                    ...deps,
                    react: {
                        singleton: true,
                        requiredVersion: deps.react,
                    },
                    'react-dom': {
                        singleton: true,
                        requiredVersion: deps['react-dom'],
                    },
                    'shared-types': {
                        singleton: true,
                        requiredVersion: '1.0.0',
                    },
                    'library-generic': {
                        singleton: true,
                        requiredVersion: '1.0.0',
                    },
                    'shared-types-product': {
                        singleton: true,
                        requiredVersion: '1.0.0',
                    },
                    'library-generic-product': {
                        singleton: true,
                        requiredVersion: '1.0.0',
                    },
                    'ui-components': {
                        singleton: true,
                        requiredVersion: '1.0.0',
                    },
                },
            }),
            new HtmlWebPackPlugin({
                template: './src/index.html',
            }),
        ],
    };
};
