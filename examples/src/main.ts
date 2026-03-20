import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import AUi from '../../packages'

const app = createApp(App)
app.use(AUi) // 全局注册组件库
app.mount('#app')
