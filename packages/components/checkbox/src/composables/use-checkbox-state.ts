import { useCurrentInstance } from '@ui-library/hooks/use-current-instance'
import { computed } from 'vue'
import type { CheckboxProps } from '../index.vue'

export const useCheckboxState = () => {
  const instance = useCurrentInstance<CheckboxProps>()

  /* 尺寸大小 */
  const cbSize = computed(() => instance.props.size)

  /* 选中状态 */
  const isChecked = computed(() => instance.props.checked)

  /* 禁用状态 */
  const isDisabled = computed(() => instance.props.disabled)

  return {
    cbSize,
    isChecked,
    isDisabled,
  }
}
