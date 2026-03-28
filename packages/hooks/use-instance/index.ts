import { getCurrentInstance } from 'vue'

export const useInstance = () => {
  const instance = getCurrentInstance()
  if (!instance) {
    throw new Error('useInstance must be called within a setup function')
  }
  return instance
}
