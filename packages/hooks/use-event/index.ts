import { ref, getCurrentInstance } from 'vue'

const hasValue = (element: EventTarget | null): element is EventTarget & { value: string } => {
  return element !== null && 'value' in element
}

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

  /* keydown / keyup */
  const keydownEvent = (e: KeyboardEvent) => {
    emit('keydown', e)
  }
  const keyupEvent = (e: KeyboardEvent) => {
    emit('keyup', e)
  }

  /* input / change */
  const inputEvent = (e: InputEvent) => {
    if (hasValue(e.currentTarget)) {
      emit('input', e.currentTarget.value, e)
    } else {
      emit('input', '', e)
    }
  }
  const changeEvent = (e: Event) => {
    if (hasValue(e.currentTarget)) {
      emit('change', e.currentTarget.value, e)
    } else {
      emit('change', '', e)
    }
  }

  /* 输入法组合输入事件 */
  const isComposition = ref(false)
  const compositionstartEvent = (e: CompositionEvent) => {
    isComposition.value = true
    emit('compositionstart', e)
  }
  const compositionupdateEvent = (e: CompositionEvent) => {
    emit('compositionupdate', e)
  }
  const compositionendEvent = (e: CompositionEvent): Promise<void> => {
    return new Promise((resolve, reject) => {
      if (isComposition.value) {
        isComposition.value = false
        emit('compositionend', e)
        resolve()
      } else {
        reject()
      }
    })
  }

  return {
    isFocus,
    focusEvent,
    blurEvent,
    isEnter,
    mouseenterEvent,
    mouseleaveEvent,
    keydownEvent,
    keyupEvent,
    inputEvent,
    changeEvent,
    isComposition,
    compositionstartEvent,
    compositionupdateEvent,
    compositionendEvent,
  }
}
