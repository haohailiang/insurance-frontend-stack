const path = require('node:path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const CompressionPlugin = require('compression-webpack-plugin');

const useCdn = process.env.USE_CDN === '1';
const cdnScripts = [
  '<script crossorigin src="https://unpkg.com/react@18.3.1/umd/react.production.min.js"></script>',
  '<script crossorigin src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js"></script>',
  '<script src="https://unpkg.com/react-router-dom@6.28.0/umd/react-router-dom.min.js"></script>',
  '<link rel="stylesheet" href="https://unpkg.com/antd@5.22.2/dist/antd.min.css" />'
].join('\n    ');

module.exports = {
  entry: './src/main.jsx',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'js/[name].[contenthash:8].js',
    chunkFilename: 'js/[name].[contenthash:8].js',
    clean: true,
    publicPath: '/'
  },
  resolve: {
    extensions: ['.js', '.jsx', '.json'],
    alias: {
      '@portfolio/lowcode/schema': path.resolve(__dirname, '../../packages/lowcode/src/schema.js')
    }
  },
  externals: useCdn
    ? {
        react: 'React',
        'react-dom': 'ReactDOM',
        'react-router-dom': 'ReactRouterDOM',
        antd: 'antd'
      }
    : {},
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [
              ['@babel/preset-env', { targets: '> 0.25%, not dead', modules: false }],
              ['@babel/preset-react', { runtime: 'automatic' }]
            ]
          }
        }
      },
      { test: /\.css$/, use: ['style-loader', 'css-loader'] }
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      title: '保单中台 · Webpack/React 对照',
      templateContent: () =>
        '<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><!-- CDN_PLACEHOLDER --></head><body><div id="root"></div></body></html>'.replace(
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
        react: {
          test: /[\\/]node_modules[\\/](react|react-dom|react-router-dom|scheduler)[\\/]/,
          name: 'react-vendor',
          priority: 20
        },
        antd: {
          test: /[\\/]node_modules[\\/](antd|@ant-design|rc-)[\\/]/,
          name: 'antd-vendor',
          priority: 15
        },
        common: { minChunks: 2, name: 'common', priority: 5, reuseExistingChunk: true }
      }
    }
  },
  devServer: {
    port: 3003,
    hot: true,
    historyApiFallback: true,
    proxy: [{ context: ['/api'], target: 'http://localhost:3001', changeOrigin: true }]
  }
};
