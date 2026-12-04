const {
  PERMISSION_CODES,
  createPolicyRows,
  filterPolicies,
  menusForRole
} = require('@portfolio/shared')

module.exports = (app) =>
  class AggregateService extends app.Service {
    menus(role = 'user') {
      return menusForRole(role)
    }

    permissions(role = 'user') {
      return PERMISSION_CODES[role] || PERMISSION_CODES.user
    }

    async dashboard() {
      const [policy, claim] = await Promise.all([
        Promise.resolve({ total: 128460, active: 112039, growth: 12.4 }),
        Promise.resolve({ pending: 37, finished: 1204, avgHours: 6.8 })
      ])
      return { policy, claim, updatedAt: new Date().toISOString(), source: 'egg-aggregate' }
    }

    policies(keyword, pageSize) {
      const filtered = filterPolicies(createPolicyRows(100000), keyword)
      return { rows: filtered.slice(0, pageSize), total: filtered.length }
    }
  }
