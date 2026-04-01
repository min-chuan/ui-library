import { useCurrentInstance } from '@ui-library/hooks/use-current-instance'
import { computed, ref, type ComputedRef, type WritableComputedRef } from 'vue'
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

  /* 主题类型 */
  const cbType = computed(() => {
    let type = 'default'
    if (props.type) {
      type = props.type
    } else if (isGroupMode.value && groupProvide!.type.value) {
      type = groupProvide!.type.value
    }
    console.log('xxx', type)
    return type
  })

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
  const isLoading = ref(false)

  return {
    cbSize,
    cbType,
    isChecked,
    isDisabled,
    isLoading,
  }
}
