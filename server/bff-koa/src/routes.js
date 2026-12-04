import Router from 'koa-router'
import jwt from 'jsonwebtoken'
import {
  ERROR_CODES,
  PERMISSION_CODES,
  createPolicyRows,
  dashboardSummary,
  filterPolicies,
  menusForRole
} from '@portfolio/shared'
import { SECRET } from './middleware.js'

const router = new Router({ prefix: '/api' })

router.get('/health', (ctx) => {
  ctx.body = { status: 'up', service: 'bff-koa' }
})

router.post('/auth/login', (ctx) => {
  const { code = 'user' } = ctx.request.body || {}
  const role = code === 'admin' ? 'admin' : 'user'
  const token = jwt.sign({ role, sub: `${code}-${Date.now()}` }, SECRET, { expiresIn: '2h' })
  ctx.body = { token, userInfo: { name: role === 'admin' ? '管理员' : '普通用户', role } }
})

router.get('/auth/menus', (ctx) => {
  ctx.body = menusForRole(ctx.state.user?.role)
})

router.get('/auth/permissions', (ctx) => {
  ctx.body = PERMISSION_CODES[ctx.state.user?.role] || PERMISSION_CODES.user
})

router.get('/dashboard', async (ctx) => {
  ctx.body = await dashboardSummary()
})

router.get('/policies', (ctx) => {
  const keyword = String(ctx.query.keyword || '')
  const pageSize = Math.min(Number(ctx.query.pageSize || 2000), 5000)
  ctx.body = {
    rows: filterPolicies(createPolicyRows(100000), keyword).slice(0, pageSize),
    total: keyword ? filterPolicies(createPolicyRows(100000), keyword).length : 100000
  }
})

router.post('/claim/upload/init', (ctx) => {
  ctx.body = { uploadId: `upload-${Date.now()}`, uploadedChunks: ctx.request.body?.uploadedChunks || [] }
})

router.post('/claim/upload/chunk', (ctx) => {
  ctx.body = { index: Number(ctx.query.index || 0), received: true }
})

router.post('/claim/report', (ctx) => {
  if (!ctx.request.body?.policyNo) {
    const error = new Error('保单号必填')
    error.code = ERROR_CODES.VALIDATION
    throw error
  }
  ctx.body = { accepted: true, policyNo: ctx.request.body.policyNo }
})

export default router
