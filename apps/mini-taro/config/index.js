const config = {
  projectName: 'mini-taro',
  framework: 'react',
  compiler: { prebundle: { enable: false } },
  env: {
    NODE_ENV: '"development"'
  },
  defineConstants: {},
  sourceRoot: 'src',
  outputRoot: 'dist',
  designWidth: 750,
  deviceRatio: { 640: 2.34, 750: 2, 828: 1.81 },
  mini: {
    postcss: { pxtransform: { enable: true } }
  },
  h5: {
    publicPath: '/',
    router: { mode: 'hash' },
    prebundle: { enable: false }
  }
}

module.exports = function (merge) {
  if (process.env.NODE_ENV === 'development') {
    return merge({}, config, require('./dev'))
  }
  return merge({}, config, require('./prod'))
}
