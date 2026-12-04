module.exports = (app) =>
  class AggregateController extends app.Controller {
    async dashboard() {
      this.ctx.body = await this.service.aggregate.dashboard()
    }

    async policies() {
      const keyword = String(this.ctx.query.keyword || '')
      const pageSize = Math.min(Number(this.ctx.query.pageSize || 2000), 5000)
      this.ctx.body = this.service.aggregate.policies(keyword, pageSize)
    }
  }
