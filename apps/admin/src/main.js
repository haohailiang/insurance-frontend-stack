import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import permission from './directives/permission'
import 'element-plus/dist/index.css'
import './styles.css'

const app = createApp(App)
app.use(router)
app.directive('permission', permission)
app.mount('#app')
