import { hasPermission } from '../store/auth'

function apply(el, binding) {
  if (!hasPermission(binding.value) && el.parentNode) {
    el.parentNode.removeChild(el)
  }
}

export default { inserted: apply, update: apply }
