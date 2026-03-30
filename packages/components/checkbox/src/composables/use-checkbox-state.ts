import { useCurrentInstance } from '@ui-library/hooks/use-current-instance'
import { computed, type ComputedRef, type WritableComputedRef } from 'vue'
import type { CheckboxPropsInner } from '../index.vue'
import type { CheckboxGroupProvide } from '../types'

interface Params {
  model: WritableComputedRef<boolean>
  isGroupMode: ComputedRef<boolean>
  groupProvide?: CheckboxGroupProvide
}

export const useCheckboxState = (params: Params) => {
  const { isGroupMode, groupProvide, model } = params

  const instance = useCurrentInstance<CheckboxPropsInner>()
  const props = instance.props

  /* 尺寸大小 */
  const cbSize = computed(() => {
    if (props.size) {
      return props.size
    } else if (isGroupMode.value && groupProvide!.size.value) {
      return groupProvide!.size.value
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

  /* 加载状态 */
  const isLoading = computed(() => props.loading)

  return {
    cbSize,
    isChecked,
    isDisabled,
    isLoading,
  }
}
