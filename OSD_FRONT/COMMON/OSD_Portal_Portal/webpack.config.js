const HtmlWebPackPlugin = require('html-webpack-plugin');
const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');
const TerserPlugin = require('terser-webpack-plugin');
const JavaScriptObfuscator = require('webpack-obfuscator');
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

const ENV = process.env.REACT_APP_ENVIRONMENT;
const APP_IP = process.env.REACT_APP_PORTAL;
const APP_AUTHENTICATION = process.env.REACT_APP_AUTHENTICATION;
const APP_ADMINISTRATION = process.env.REACT_APP_ADMINISTRATION;
const APP_DASHBOARD = process.env.REACT_APP_DASHBOARD;
const APP_PROVIDERS = process.env.REACT_APP_PROVIDERS;
const APP_JOURNAL = process.env.REACT_APP_JOURNAL;
const APP_REPORTS = process.env.REACT_APP_REPORTS;
const APP_ANALYTICS = process.env.REACT_APP_ANALYTICS;
const APP_SHARD = process.env.REACT_APP_SHARD;
const PORT_MAIN = process.env.REACT_APP_PORT_PORTAL;
const WEBPACK_CONFIG_PROTOCOL = process.env.REACT_APP_WEBPACK_CONFIG_PROTOCOL;

const mode = ENV === 'LOCAL' ? 'development' : 'production';
const production = ENV === 'PROD';
const devtool = ENV === 'LOCAL' ? 'eval-source-map' : 'hidden-source-map';
const obfuscatorOptions = {
    rotateStringArray: true,
    stringArray: true,
    stringArrayThreshold: 0,
    splitStrings: false,
    unicodeEscapeSequence: false,
    compact: true,
    controlFlowFlattening: false,
    deadCodeInjection: false,
    deadCodeInjectionThreshold: 0.4,
    disableConsoleOutput: production,
    identifierNamesGenerator: 'hexadecimal',
    numbersToExpressions: true,
    simplify: true,
};

module.exports = (_, argv) => {
    const envVariables = Object.keys(process.env).reduce((acc, key) => {
        acc[key] = JSON.stringify(process.env[key]);
        return acc;
    }, {});

    return {
        mode,
        devtool,
        optimization: {
            minimize: true,
            minimizer: [
                new TerserPlugin({
                    terserOptions: {
                        compress: {
                            drop_console: production,
                            drop_debugger: production,
                        },
                        mangle: true,
                        keep_classnames: false,
                        keep_fnames: false,
                    },
                }),
            ],
        },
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
            compress: true,
            watchFiles: [path.resolve(__dirname, 'src')],
            static: {
                watch: {
                    ignored: /node_modules/,
                },
            },
            client: {
                overlay: true,
                progress: true,
                reconnect: true,
            },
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
                name: 'portal',
                filename: 'remoteEntry.js',
                remotes: {
                    authentication: `authentication@${WEBPACK_CONFIG_PROTOCOL}://${APP_AUTHENTICATION}/remoteEntry.js`,
                    administration: `administration@${WEBPACK_CONFIG_PROTOCOL}://${APP_ADMINISTRATION}/remoteEntry.js`,
                    dashboard: `dashboard@${WEBPACK_CONFIG_PROTOCOL}://${APP_DASHBOARD}/remoteEntry.js`,
                    providers: `providers@${WEBPACK_CONFIG_PROTOCOL}://${APP_PROVIDERS}/remoteEntry.js`,
                    journal: `journal@${WEBPACK_CONFIG_PROTOCOL}://${APP_JOURNAL}/remoteEntry.js`,
                    reports: `reports@${WEBPACK_CONFIG_PROTOCOL}://${APP_REPORTS}/remoteEntry.js`,
                    analytics: `analytics@${WEBPACK_CONFIG_PROTOCOL}://${APP_ANALYTICS}/remoteEntry.js`,
                    shard: `shard@${WEBPACK_CONFIG_PROTOCOL}://${APP_SHARD}/remoteEntry.js`,
                },
                exposes: {},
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
                    'shared-types-product': {
                        singleton: true,
                        requiredVersion: '1.0.0',
                    },
                    'library-generic': {
                        singleton: true,
                        requiredVersion: '1.0.0',
                    },
                    'ui-components': {
                        singleton: true,
                        requiredVersion: '1.0.0',
                    },
                    primeicons: { singleton: true, requiredVersion: deps.primeicons },
                },
            }),
            new HtmlWebPackPlugin({
                template: './src/index.html',
            }),
            ...(ENV !== 'LOCAL' ? [new JavaScriptObfuscator(obfuscatorOptions)] : []),
        ],
    };
};
