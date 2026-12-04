import Koa from 'koa'
import bodyParser from 'koa-bodyparser'
import { compose } from './compose.js'
import { authenticate, errorHandler, logger, requestId, responseWrapper } from './middleware.js'
import router from './routes.js'

const app = new Koa()
const port = Number(process.env.PORT || 3001)

app.use(bodyParser())
app.use(compose([requestId, logger, errorHandler, responseWrapper, authenticate, router.routes()]))

app.listen(port, () => {
  console.log(`[bff-koa] listening on http://localhost:${port}`)
})
