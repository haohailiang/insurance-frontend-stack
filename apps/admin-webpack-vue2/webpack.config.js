const path = require('node:path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const CompressionPlugin = require('compression-webpack-plugin');
const { VueLoaderPlugin } = require('vue-loader');

const useCdn = process.env.USE_CDN === '1';
const cdnScripts = [
  '<script src="https://unpkg.com/vue@2.7.16/dist/vue.min.js"></script>',
  '<script src="https://unpkg.com/vue-router@3.6.5/dist/vue-router.min.js"></script>',
  '<script src="https://unpkg.com/element-ui@2.15.14/lib/index.js"></script>',
  '<link rel="stylesheet" href="https://unpkg.com/element-ui@2.15.14/lib/theme-chalk/index.css" />'
].join('\n    ');

module.exports = {
  entry: './src/main.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'js/[name].[contenthash:8].js',
    chunkFilename: 'js/[name].[contenthash:8].js',
    clean: true,
    publicPath: '/'
  },
  resolve: {
    extensions: ['.js', '.vue', '.json'],
    alias: { vue$: 'vue/dist/vue.esm.js' }
  },
  externals: useCdn ? { vue: 'Vue', 'vue-router': 'VueRouter', 'element-ui': 'ELEMENT' } : {},
  module: {
    rules: [
      { test: /\.vue$/, loader: 'vue-loader' },
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [['@babel/preset-env', { targets: '> 0.25%, not dead', modules: false }]]
          }
        }
      },
      { test: /\.css$/, use: ['style-loader', 'css-loader'] }
    ]
  },
  plugins: [
    new VueLoaderPlugin(),
    new HtmlWebpackPlugin({
      title: '保单中台 · Webpack/Vue2 对照',
      templateContent: () =>
        '<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:," /><!-- CDN_PLACEHOLDER --></head><body><div id="app"></div></body></html>'.replace(
          '<!-- CDN_PLACEHOLDER -->',
          useCdn ? cdnScripts : ''
        )
    }),
    new CompressionPlugin({ algorithm: 'gzip', test: /\.(js|css|html)$/, threshold: 1024 }),
    new CompressionPlugin({
      algorithm: 'brotliCompress',
      filename: '[path][base].br',
      test: /\.(js|css|html)$/,
      threshold: 1024
    })
  ],
  optimization: {
    minimize: true,
    minimizer: [new TerserPlugin({ parallel: true })],
    runtimeChunk: 'single',
    splitChunks: {
      chunks: 'all',
      cacheGroups: {
        vue: {
          test: /[\\/]node_modules[\\/](vue|vue-router)[\\/]/,
          name: 'vue-vendor',
          priority: 20
        },
        ui: { test: /[\\/]node_modules[\\/]element-ui[\\/]/, name: 'element-ui', priority: 15 },
        common: { minChunks: 2, name: 'common', priority: 5, reuseExistingChunk: true }
      }
    }
  },
  devServer: {
    port: 3002,
    hot: true,
    historyApiFallback: true,
    proxy: [{ context: ['/api'], target: 'http://localhost:3001', changeOrigin: true }]
  }
};
