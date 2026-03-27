import { getCurrentInstance } from 'vue'

export const useInstance = (hookName: string) => {
  const instance = getCurrentInstance()
  if (!instance) {
    throw new Error(hookName + ' must be called within a setup function')
  }
  return instance
}
