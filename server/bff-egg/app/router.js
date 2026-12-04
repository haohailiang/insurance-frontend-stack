module.exports = (app) => {
  const { router, controller } = app
  router.get('/api/health', controller.health.index)
  router.post('/api/auth/login', controller.auth.login)
  router.get('/api/auth/menus', controller.auth.menus)
  router.get('/api/auth/permissions', controller.auth.permissions)
  router.get('/api/dashboard', controller.aggregate.dashboard)
  router.get('/api/policies', controller.aggregate.policies)
  router.post('/api/claim/upload/init', controller.claim.init)
  router.post('/api/claim/upload/chunk', controller.claim.chunk)
  router.post('/api/claim/report', controller.claim.report)
}
