import { ref, getCurrentInstance } from 'vue'

export const useEvent = () => {
  const instance = getCurrentInstance()
  if (!instance) {
    throw new Error('useEvent must be called within a setup function')
  }

  const emit = instance.emit

  /* focus / blur */
  const isFocus = ref(false)
  const focusEvent = (e: FocusEvent) => {
    isFocus.value = true
    emit('focus', e)
  }
  const blurEvent = (e: FocusEvent) => {
    isFocus.value = false
    emit('blur', e)
  }

  /* mouseenter / moseleave */
  const isEnter = ref(false)
  const mouseenterEvent = (e: MouseEvent) => {
    isEnter.value = true
    emit('mouseenter', e)
  }
  const mouseleaveEvent = (e: MouseEvent) => {
    isEnter.value = false
    emit('mouseleave', e)
  }

  return {
    isFocus,
    focusEvent,
    blurEvent,
    isEnter,
    mouseenterEvent,
    mouseleaveEvent,
  }
}
