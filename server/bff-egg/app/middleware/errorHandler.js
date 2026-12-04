const { ERROR_CODES, fail } = require('@portfolio/shared')

module.exports = () => async (ctx, next) => {
  try {
    await next()
  } catch (error) {
    ctx.status = error.status || 200
    ctx.body = fail(error.code || ERROR_CODES.SERVER, error.message || '服务异常', ctx.state.traceId)
  }
}
