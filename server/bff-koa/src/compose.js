export function compose(middlewares) {
  return function composed(ctx, next) {
    let index = -1
    function dispatch(position) {
      if (position <= index) return Promise.reject(new Error('next() 被调用多次'))
      index = position
      const middleware = middlewares[position]
      if (!middleware) return next ? next(ctx) : Promise.resolve()
      return Promise.resolve(middleware(ctx, () => dispatch(position + 1)))
    }
    return dispatch(0)
  }
}
