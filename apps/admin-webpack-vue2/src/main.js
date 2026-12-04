import Vue from 'vue'
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'
import App from './App.vue'
import router from './router'
import permission from './directives/permission'
import './styles.css'

Vue.use(ElementUI)
Vue.directive('permission', permission)
Vue.config.productionTip = false

new Vue({ router, render: (h) => h(App) }).$mount('#app')
