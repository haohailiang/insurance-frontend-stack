module.exports = () => async (ctx, next) => {
  ctx.state.traceId = ctx.get('X-Request-Id') || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  ctx.set('X-Trace-Id', ctx.state.traceId)
  const started = Date.now()
  try {
    await next()
  } finally {
    console.log(`[egg:${ctx.state.traceId}] ${ctx.method} ${ctx.path} ${Date.now() - started}ms`)
  }
}
