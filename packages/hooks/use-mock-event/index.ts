import type { ShallowRef } from 'vue'

export const useMockEvent = () => {
  const mockInputEvent = (ref: ShallowRef<HTMLElement | null>, data: string = ''): InputEvent => {
    const inputEvent = new InputEvent('input', {
      bubbles: true,
      cancelable: false,
      composed: true,
      data,
    })
    if (ref.value) {
      // 将事件目标设置为输入框元素
      Object.defineProperty(inputEvent, 'currentTarget', {
        value: ref.value,
        writable: false,
      })

      Object.defineProperty(inputEvent, 'target', {
        value: ref.value,
        writable: false,
      })
      return inputEvent
    }
    return inputEvent
  }

  return {
    mockInputEvent,
  }
}
