import type { ShallowRef } from 'vue'
import { hasSelect } from '@ui-library/utils/types/elements'
export const useExpose = (_ref: ShallowRef<HTMLElement | null>) => {
  const focusExpose = () => {
    _ref.value && _ref.value.focus()
  }

  const selectExpose = () => {
    if (_ref.value && hasSelect(_ref.value)) {
      _ref.value.select()
    }
  }

  return { focusExpose, selectExpose }
}
