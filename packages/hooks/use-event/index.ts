import { ref, getCurrentInstance } from 'vue'

export const useEvent = () => {
  const instance = getCurrentInstance()
  if (!instance) {
    throw new Error('useEvent must be called within a setup function')
  }

  const emit = instance.emit
  const isFocus = ref(false)
  const focusEvent = (e: FocusEvent) => {
    isFocus.value = true
    emit('focus', e)
  }
  const blurEvent = (e: FocusEvent) => {
    isFocus.value = false
    emit('blur', e)
  }

  return {
    isFocus,
    focusEvent,
    blurEvent,
  }
}
