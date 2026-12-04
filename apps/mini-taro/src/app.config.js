export default {
  pages: ['pages/index/index', 'pages/login/index'],
  subPackages: [
    {
      root: 'pages/policy',
      pages: ['list/index', 'detail/index']
    },
    {
      root: 'pages/claim',
      pages: ['report/index']
    }
  ],
  preloadRule: {
    'pages/index/index': { network: 'all', packages: ['pages/policy'] }
  },
  window: { navigationBarTitleText: '保单服务', backgroundColor: '#f5f7fa' }
}
