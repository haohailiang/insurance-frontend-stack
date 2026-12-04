const jwt = require('jsonwebtoken')

module.exports = (app) =>
  class AuthController extends app.Controller {
    async login() {
      const { code = 'user' } = this.ctx.request.body || {}
      const role = code === 'admin' ? 'admin' : 'user'
      const token = jwt.sign({ role, sub: `${code}-${Date.now()}` }, this.app.config.jwt.secret, { expiresIn: '2h' })
      this.ctx.body = { token, userInfo: { name: role === 'admin' ? '管理员' : '普通用户', role } }
    }

    async menus() {
      this.ctx.body = this.service.aggregate.menus(this.ctx.state.user?.role)
    }

    async permissions() {
      this.ctx.body = this.service.aggregate.permissions(this.ctx.state.user?.role)
    }
  }
