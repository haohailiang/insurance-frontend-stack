const ERROR_CODES = {
  OK: 0,
  UNAUTHORIZED: 40101,
  FORBIDDEN: 40301,
  NOT_FOUND: 40401,
  VALIDATION: 40001,
  UPLOAD: 50001,
  SERVER: 50000
}

const ok = (data, message = 'ok', traceId = '') => ({ code: ERROR_CODES.OK, message, data, traceId })
const fail = (code, message, traceId = '') => ({ code, message, data: null, traceId })

const ROLES = { ADMIN: 'admin', USER: 'user' }

const PERMISSION_CODES = {
  admin: ['dashboard:view', 'policy:list', 'policy:claim', 'policy:export', 'policy:delete', 'system:user', 'system:role', 'lowcode:view'],
  user: ['dashboard:view', 'policy:list', 'lowcode:view']
}

const MENUS = [
  { id: 1, title: '工作台', path: '/dashboard', icon: 'Dashboard', permission: 'dashboard:view' },
  {
    id: 2,
    title: '保单管理',
    path: '/policy',
    icon: 'Document',
    permission: 'policy:list',
    children: [
      { id: 21, title: '保单列表', path: '/policy/list', permission: 'policy:list' },
      { id: 22, title: '理赔报案', path: '/policy/claim', permission: 'policy:claim' }
    ]
  },
  {
    id: 3,
    title: '系统管理',
    path: '/system',
    icon: 'Setting',
    permission: 'system:user',
    children: [
      { id: 31, title: '用户管理', path: '/system/user', permission: 'system:user' },
      { id: 32, title: '角色管理', path: '/system/role', permission: 'system:role' }
    ]
  },
  { id: 4, title: '低代码演示', path: '/lowcode', icon: 'Tools', permission: 'lowcode:view' }
]

function menusForRole(role) {
  const codes = PERMISSION_CODES[role] || PERMISSION_CODES.user
  return MENUS.filter((item) => codes.includes(item.permission)).map((item) => ({
    ...item,
    children: item.children && item.children.filter((child) => codes.includes(child.permission))
  }))
}

const SURNAMES = ['张', '李', '王', '赵', '陈', '刘', '杨', '黄', '周', '吴']
const PRODUCTS = ['安心保终身寿险', '康健重疾险', '安行意外险', '安稳医疗险', '福满多年金险']
const STATUSES = ['生效中', '待生效', '已终止', '理赔中']

function createPolicyRows(count = 100000) {
  const rows = new Array(count)
  for (let i = 0; i < count; i++) {
    rows[i] = {
      id: i + 1,
      policyNo: `P2026${String(i + 1).padStart(8, '0')}`,
      holder: `${SURNAMES[i % SURNAMES.length]}**`,
      product: PRODUCTS[i % PRODUCTS.length],
      premium: 1000 + ((i * 37) % 9000),
      status: STATUSES[i % STATUSES.length],
      effectiveDate: `2026-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`
    }
  }
  return rows
}

function filterPolicies(rows, keyword = '') {
  if (!keyword) return rows
  const key = String(keyword).trim().toLowerCase()
  return rows.filter(
    (row) =>
      row.policyNo.toLowerCase().includes(key) ||
      row.holder.toLowerCase().includes(key) ||
      row.product.toLowerCase().includes(key)
  )
}

async function dashboardSummary() {
  const [policy, claim] = await Promise.all([
    Promise.resolve({ total: 128460, active: 112039, growth: 12.4 }),
    Promise.resolve({ pending: 37, finished: 1204, avgHours: 6.8 })
  ])
  return { policy, claim, updatedAt: new Date().toISOString() }
}

function sliceFile(file, chunkSize = 2 * 1024 * 1024) {
  const chunks = []
  for (let start = 0; start < file.size; start += chunkSize) {
    chunks.push({ index: chunks.length, blob: file.slice(start, Math.min(start + chunkSize, file.size)) })
  }
  return chunks
}

function calcPendingChunks(uploaded = [], total = 0) {
  const done = new Set(uploaded)
  return Array.from({ length: total }, (_, index) => index).filter((index) => !done.has(index))
}

function diffSetData(prev, next) {
  const patch = {}
  for (const key of Object.keys(next)) {
    if (prev[key] !== next[key]) patch[key] = next[key]
  }
  return patch
}

function cdnImage(url, width = 300) {
  if (!url) return url
  const separator = url.includes('?') ? '&' : '?'
  return `${url}${separator}x-oss-process=image/resize,w_${width},quality_80`
}

module.exports = {
  ERROR_CODES,
  ok,
  fail,
  ROLES,
  PERMISSION_CODES,
  MENUS,
  menusForRole,
  createPolicyRows,
  filterPolicies,
  dashboardSummary,
  sliceFile,
  calcPendingChunks,
  diffSetData,
  cdnImage
}
