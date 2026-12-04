module.exports = (app) =>
  class HealthController extends app.Controller {
    async index() {
      this.ctx.body = { status: 'up', service: 'bff-egg' }
    }
  }
