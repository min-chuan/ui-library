import { useCurrentInstance } from '@ui-library/hooks'
import type { CheckboxPropsInner } from '../index.vue'
import {
  computed,
  type ComputedRef,
  type WritableComputedRef,
  type Ref,
  type ModelRef,
  toRaw,
} from 'vue'
import type { CheckboxGroupProvide, CheckboxValue } from '../types'

interface Params {
  isGroupMode: ComputedRef<boolean>
  groupProvide: CheckboxGroupProvide | undefined
  isDisabled: ComputedRef<boolean>
  isLoading: Ref<boolean>
  cbModel: ModelRef<CheckboxValue>
  model: WritableComputedRef<boolean>
  getValueFromModel: (modelValue: boolean, props: CheckboxPropsInner) => CheckboxValue
  getGroupValueFromModel: (
    modelValue: boolean,
    groupModelValue: CheckboxValue[],
    valueProp: CheckboxValue
  ) => CheckboxValue[]
}
export const useCheckboxEvent = (params: Params) => {
  const {
    groupProvide,
    isGroupMode,
    isDisabled,
    isLoading,
    model,
    cbModel,
    getValueFromModel,
    getGroupValueFromModel,
  } = params

  const beforeChange = computed(() =>
    isGroupMode.value ? groupProvide!.beforeChange.value : props.beforeChange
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
    const { newValue, oldValue } = getBeforeChangeParams()

    const invokeResult = beforeChange.value as (
      newValue: CheckboxValue | CheckboxValue[],
      oldValue: CheckboxValue | CheckboxValue[]
    ) => Promise<void>

    invokeResult(newValue, oldValue)
      .then(updateData)
      .catch(() => console.log('[ui-library] [a-checkbox] 异步操作失败'))
      .finally(() => (isLoading.value = false))
    return
  }

  // 获取beforeChange的参数
  const getBeforeChangeParams = () => {
    if (isGroupMode.value) {
      const oldValue = [...groupProvide!.groupModel.value]
      const newValue = getGroupValueFromModel(
        !model.value,
        groupProvide!.groupModel.value,
        props.value!
      )
      return {
        oldValue,
        newValue,
      }
    } else {
      const oldValue = cbModel.value
      const newValue = getValueFromModel(!model.value, props)
      return {
        oldValue,
        newValue,
      }
    }
  }

  // 异步操作成功后，手动修改v-model的数据
  const updateData = () => {
    model.value = !model.value
  }

  return { clickEvent }
}
