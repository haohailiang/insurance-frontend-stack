import jwt from 'jsonwebtoken'
import { ERROR_CODES, fail, ok } from '@portfolio/shared'

export const SECRET = process.env.JWT_SECRET || 'xinzhi-portfolio-secret'

export function requestId(ctx, next) {
  ctx.state.traceId = ctx.get('X-Request-Id') || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  ctx.set('X-Trace-Id', ctx.state.traceId)
  return next()
}

export async function logger(ctx, next) {
  const started = Date.now()
  try {
    await next()
  } finally {
    console.log(`[${ctx.state.traceId}] ${ctx.method} ${ctx.path} ${Date.now() - started}ms`)
  }
}

export async function errorHandler(ctx, next) {
  try {
    await next()
  } catch (error) {
    const code = error.code || ERROR_CODES.SERVER
    ctx.status = error.status || 200
    ctx.body = fail(code, error.message || '服务异常', ctx.state.traceId)
  }
}

export async function responseWrapper(ctx, next) {
  await next()
  if (ctx.body !== undefined && !ctx.body?.__wrapped) {
    ctx.body = ok(ctx.body, 'ok', ctx.state.traceId)
  }
}

export async function authenticate(ctx, next) {
  const whitelist = ['/api/auth/login', '/api/health']
  if (whitelist.includes(ctx.path)) return next()
  const authorization = ctx.get('Authorization') || ''
  const token = authorization.replace(/^Bearer\s+/i, '')
  if (!token) {
    const error = new Error('未登录或凭证缺失')
    error.code = ERROR_CODES.UNAUTHORIZED
    error.status = 401
    throw error
  }
  try {
    ctx.state.user = jwt.verify(token, SECRET)
  } catch {
    const error = new Error('凭证无效或已过期')
    error.code = ERROR_CODES.UNAUTHORIZED
    error.status = 401
    throw error
  }
  return next()
}
