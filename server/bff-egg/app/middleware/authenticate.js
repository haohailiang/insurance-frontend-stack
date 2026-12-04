const jwt = require('jsonwebtoken')
const { ERROR_CODES } = require('@portfolio/shared')

module.exports = (options, app) => async (ctx, next) => {
  const whitelist = options.whitelist || []
  if (whitelist.includes(ctx.path)) return next()

  const token = String(ctx.get('Authorization') || '').replace(/^Bearer\s+/i, '')
  if (!token) {
    const error = new Error('未登录或凭证缺失')
    error.code = ERROR_CODES.UNAUTHORIZED
    error.status = 401
    throw error
  }
  try {
    ctx.state.user = jwt.verify(token, app.config.jwt.secret)
  } catch {
    const error = new Error('凭证无效或已过期')
    error.code = ERROR_CODES.UNAUTHORIZED
    error.status = 401
    throw error
  }
  return next()
}
