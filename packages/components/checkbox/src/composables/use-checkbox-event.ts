import { useCurrentInstance } from '@ui-library/hooks'
import type { CheckboxPropsInner } from '../index.vue'
import { computed, type ComputedRef, type WritableComputedRef } from 'vue'
import type { CheckboxGroupProvide } from '../types'

interface Params {
  isGroupMode: ComputedRef<boolean>
  groupProvide?: CheckboxGroupProvide
  isDisabled: ComputedRef<boolean>
  isLoading: ComputedRef<boolean>
  model: WritableComputedRef<boolean>
}
export const useCheckboxEvent = (params: Params) => {
  const { groupProvide, isGroupMode, isDisabled, isLoading, model } = params

  const instance = useCurrentInstance<CheckboxPropsInner>()
  const props = instance.props
  const clickEvent = (e: MouseEvent) => {
    // 如果处于禁用或加载状态，不处理
    if (isDisabled.value || isLoading.value) return

    if (isGroupMode.value && groupProvide!.beforeChange.value) {
      e.preventDefault()
      groupProvide!.beforeChange.value().then(() => {
        model.value = !model.value
      })
      return
    }

    if (props.beforeChange) {
      // 阻止复选框选中状态的默认行为
      e.preventDefault()
      props.beforeChange().then(() => {
        model.value = !model.value
      })
      return
    }
  }

  return { clickEvent }
}
