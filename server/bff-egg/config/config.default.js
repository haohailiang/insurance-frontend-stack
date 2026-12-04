module.exports = () => {
  const config = {}

  config.keys = 'xinzhi-egg-portfolio-key'
  config.port = Number(process.env.PORT || 3002)
  config.jwt = { secret: process.env.JWT_SECRET || 'xinzhi-portfolio-secret' }
  config.middleware = ['trace', 'errorHandler', 'responseWrapper', 'authenticate']
  config.authenticate = { whitelist: ['/api/auth/login', '/api/health'] }

  return config
}
