import { useCurrentInstance } from '@ui-library/hooks/use-current-instance'
import { computed, type ComputedRef } from 'vue'
import type { CheckboxPropsInner } from '../index.vue'
import type { CheckboxGroupProps } from '../types'

interface Params {
  isGroupMode: ComputedRef<boolean>
  groupProps?: ComputedRef<CheckboxGroupProps>
}

export const useCheckboxState = (params: Params) => {
  const { isGroupMode, groupProps } = params

  const instance = useCurrentInstance<CheckboxPropsInner>()

  /* 尺寸大小 */
  const cbSize = computed(() => {
    if (instance.props.size) {
      return instance.props.size
    } else if (isGroupMode.value && groupProps?.value.size) {
      return groupProps.value.size
    } else {
      return 'default'
    }
  })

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
