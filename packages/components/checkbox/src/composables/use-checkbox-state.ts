import { useCurrentInstance } from '@ui-library/hooks/use-current-instance'
import { computed, type ComputedRef, type WritableComputedRef } from 'vue'
import type { CheckboxPropsInner } from '../index.vue'
import type { CheckboxGroupProps } from '../types'

interface Params {
  model: WritableComputedRef<boolean>
  isGroupMode: ComputedRef<boolean>
  groupProps?: ComputedRef<CheckboxGroupProps>
}

export const useCheckboxState = (params: Params) => {
  const { isGroupMode, groupProps, model } = params

  const instance = useCurrentInstance<CheckboxPropsInner>()
  const props = instance.props

  /* 尺寸大小 */
  const cbSize = computed(() => {
    if (props.size) {
      return props.size
    } else if (isGroupMode.value && groupProps?.value.size) {
      return groupProps.value.size
    } else {
      return 'default'
    }
  })

  /* 选中状态 */
  const isChecked = computed(() => {
    return model.value
  })

  /* 禁用状态 */
  const isDisabled = computed(() => props.disabled)

  return {
    cbSize,
    isChecked,
    isDisabled,
  }
}
