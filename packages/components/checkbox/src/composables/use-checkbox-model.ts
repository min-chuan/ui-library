import { computed, type ModelRef, type ComputedRef, type WritableComputedRef } from 'vue'
import type { CheckboxValue, CheckboxGroupProvide, CheckboxAllProvide } from '../types'
import { useCurrentInstance } from '@ui-library/hooks'
import type { CheckboxPropsInner } from '../index.vue'
// 数据处理模块

interface Params {
  cbModel: ModelRef<CheckboxValue>
  isGroupMode: ComputedRef<boolean>
  groupProvide: CheckboxGroupProvide | undefined
  isAllMode: ComputedRef<boolean>
  allProvide: CheckboxAllProvide | undefined
}
export const useCheckboxModel = (params: Params) => {
  const { cbModel, isGroupMode, groupProvide, isAllMode, allProvide } = params

  const instance = useCurrentInstance<CheckboxPropsInner>()
  const props = instance.props
  const emit = instance.emit

  const model = computed({
    get() {
      // 没有props.value 降级为单个复选框模式
      if (isGroupMode.value) {
        // 复选框组模式
        return groupProvide!.groupModel.value.includes(props.value!)
      } else {
        // 单个复选框模式
        return cbModel.value === props.trueValue
      }
    },
    set(value) {
      // 没有props.value 降级为单个复选框模式
      if (isGroupMode.value) {
        // 复选框组模式
        const groupModelValue = groupProvide!.groupModel.value
        let targetValue: CheckboxValue[] = getGroupValueFromModel(
          value,
          groupModelValue,
          props.value!
        )
        groupProvide!.groupModel.value = targetValue
        groupProvide!.changeEvent(targetValue)
      } else {
        // 单个复选框模式
        let targetValue: CheckboxValue = getValueFromModel(value, props)
        cbModel.value = targetValue
        emit('change', targetValue)
      }
    },
  })

  // 初始化所有可选项
  if (isAllMode.value && !props.all && props.value !== undefined) {
    allProvide!.allOptions.value.push(props.value)
  }

  // 复选框组模式下，根据model的值获取cbModel的值
  const getGroupValueFromModel = (
    modelValue: boolean,
    groupModelValue: CheckboxValue[],
    valueProp: CheckboxValue
  ): CheckboxValue[] => {
    if (modelValue) {
      return [...groupModelValue, valueProp]
    }
    return groupModelValue.filter((item) => item !== valueProp)
  }

  // 单个复选框模式下，根据model的值获取cbModel的值
  const getValueFromModel = (modelValue: boolean, props: CheckboxPropsInner): CheckboxValue => {
    if (modelValue) {
      return props.trueValue
    }
    return props.falseValue
  }

  return { model, getGroupValueFromModel, getValueFromModel }
}
