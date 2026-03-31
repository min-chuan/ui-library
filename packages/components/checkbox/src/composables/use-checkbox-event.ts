import { useCurrentInstance } from '@ui-library/hooks'
import type { CheckboxPropsInner } from '../index.vue'
import { computed, type ComputedRef, type WritableComputedRef, type Ref } from 'vue'
import type { CheckboxGroupProvide } from '../types'

interface Params {
  isGroupMode: ComputedRef<boolean>
  groupProvide?: CheckboxGroupProvide
  isDisabled: ComputedRef<boolean>
  isLoading: Ref<boolean>
  model: WritableComputedRef<boolean>
}
export const useCheckboxEvent = (params: Params) => {
  const { groupProvide, isGroupMode, isDisabled, isLoading, model } = params

  const beforeChange = computed(() =>
    isGroupMode.value ? groupProvide?.beforeChange.value : props.beforeChange
  )

  const instance = useCurrentInstance<CheckboxPropsInner>()
  const props = instance.props
  const clickEvent = (e: MouseEvent) => {
    if (!beforeChange.value) return
    // 如果处于禁用或加载状态，不处理
    if (isDisabled.value || isLoading.value) return
    // 阻止复选框选中状态的默认行为
    e.preventDefault()

    isLoading.value = true
    beforeChange
      .value()
      .then(updateData)
      .catch(() => console.log('[ui-library] [a-checkbox] 异步操作失败'))
      .finally(() => (isLoading.value = false))
    return
  }

  // 异步操作成功后，手动修改v-model的数据
  const updateData = () => {
    model.value = !model.value
  }

  return { clickEvent }
}
