import { useAuth, hasPermission } from '../auth'

export default function HasPermission({ code, children }) {
  const auth = useAuth()
  return hasPermission(code, auth) ? children : null
}
