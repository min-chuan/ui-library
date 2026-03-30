import type { App, Component, Plugin } from 'vue'

/**
 * 为 Vue 组件添加 install 方法，使其可以作为 Vue 插件使用
 * @param component Vue 组件
 * @returns 添加了 install 方法的组件
 */
export const componentInstall = <T extends Component>(component: T): T & Plugin => {
  const installable = component as T & Plugin

  // 使用类型断言确保组件有 name 属性
  const componentWithName = component as T & { name?: string }

  if (componentWithName.name) {
    installable.install = (app: App) => {
      app.component(componentWithName.name!, component)
    }
  } else {
    // 如果没有 name 属性，仍然添加 install 方法但不注册组件
    installable.install = (app: App) => {
      console.warn(
        '[ui-library] Component has no name property, cannot register with app.component()'
      )
    }
  }

  return installable
}
