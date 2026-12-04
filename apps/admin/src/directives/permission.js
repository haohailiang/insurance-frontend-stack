import { hasPermission } from '../store/auth'

function apply(el, binding) {
  if (!hasPermission(binding.value)) {
    el.dataset.permissionDenied = 'true'
    el.style.display = 'none'
    if (el.parentNode && !el.dataset.permissionRemoved) {
      el.dataset.permissionRemoved = 'true'
      el.parentNode.removeChild(el)
    }
  }
}

export default {
  mounted: apply,
  updated: apply
}
