// 向外按需导出所有组件
export * from './components'

import components from './utils/components'
import type { App } from 'vue'

// 封装一个全局注册所有组件的插件函数
export const install = (app: App) => {
  components.forEach((component) => app.use(component))
}

// 默认导出全局注册插件函数
export default install
