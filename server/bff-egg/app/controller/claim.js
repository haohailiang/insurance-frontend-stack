const { ERROR_CODES } = require('@portfolio/shared')

module.exports = (app) =>
  class ClaimController extends app.Controller {
    async init() {
      this.ctx.body = { uploadId: `upload-${Date.now()}`, uploadedChunks: this.ctx.request.body?.uploadedChunks || [] }
    }

    async chunk() {
      this.ctx.body = { index: Number(this.ctx.query.index || 0), received: true }
    }

    async report() {
      if (!this.ctx.request.body?.policyNo) {
        const error = new Error('保单号必填')
        error.code = ERROR_CODES.VALIDATION
        throw error
      }
      this.ctx.body = { accepted: true, policyNo: this.ctx.request.body.policyNo }
    }
  }
