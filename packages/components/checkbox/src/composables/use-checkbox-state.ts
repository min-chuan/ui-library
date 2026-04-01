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
    // 就近原则
    if (isGroupMode.value && groupProvide!.type.value) {
      type = groupProvide!.type.value
    } else if (props.type) {
      type = props.type
    }
    return type
  })

  /* 尺寸大小 */
  const cbSize = computed(() => {
    let size = 'default'
    // 就近原则
    if (isGroupMode.value && groupProvide!.size.value) {
      size = groupProvide!.size.value
    } else if (props.size) {
      size = props.size
    }
    return size
  })

  /* 选中状态 */
  const isChecked = computed(() => {
    return model.value
  })

  /* 禁用状态 */
  const isDisabled = computed(() => {
    let disabled = false
    // 就远原则
    if (props.disabled) {
      disabled = props.disabled
    } else if (isGroupMode.value && groupProvide!.disabled.value) {
      disabled = groupProvide!.disabled.value
    }
    return disabled
  })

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
