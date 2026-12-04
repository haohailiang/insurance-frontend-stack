const { ok } = require('@portfolio/shared')

module.exports = () => async (ctx, next) => {
  await next()
  if (ctx.body !== undefined && !ctx.body?.__wrapped) {
    ctx.body = ok(ctx.body, 'ok', ctx.state.traceId)
  }
}
