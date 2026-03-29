import { getCurrentInstance, type ComponentInternalInstance } from 'vue'

export const useCurrentInstance = <T = Record<string, unknown>>() => {
  const instance = getCurrentInstance()
  if (!instance) {
    throw new Error('useCurrentInstance 必须在 setup 函数中调用')
  }
  return instance as ComponentInternalInstance & { props: T }
}
