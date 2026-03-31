// 全局组件类型声明
// 注意：对于运行时才能获得的类型，TypeScript本身并不支持，需要插件+声明文件配合
// 使得 Vue(Official)插件能够识别全局注册的组件及其 Props 类型

declare module 'vue' {
  export interface GlobalComponents {
    'a-button': (typeof import('./components/button'))['AButton']
    'a-button-group': (typeof import('./components/button-group'))['AButtonGroup']
    'a-icon': (typeof import('./components/icon'))['AIcon']
    'a-input': (typeof import('./components/input'))['AInput']
    'a-textarea': (typeof import('./components/textarea'))['ATextarea']
    'a-row': (typeof import('./components/row'))['ARow']
    'a-col': (typeof import('./components/col'))['ACol']
    'a-container': (typeof import('./components/container'))['AContainer']
    'a-header': (typeof import('./components/container'))['AHeader']
    'a-aside': (typeof import('./components/container'))['AAside']
    'a-main': (typeof import('./components/container'))['AMain']
    'a-footer': (typeof import('./components/container'))['AFooter']
    'a-checkbox': (typeof import('./components/checkbox'))['ACheckbox']
    'a-checkbox-group': (typeof import('./components/checkbox'))['ACheckboxGroup']
    'a-checkbox-all': (typeof import('./components/checkbox'))['ACheckboxAll']
  }
}

export {}
