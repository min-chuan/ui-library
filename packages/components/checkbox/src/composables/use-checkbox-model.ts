import { computed, type ModelRef, type ComputedRef } from 'vue'
import type { CheckboxValue, CheckboxGroupProvide } from '../types'
import { useCurrentInstance } from '@ui-library/hooks'
import type { CheckboxPropsInner } from '../index.vue'
// 数据处理模块

interface Params {
  cbModel: ModelRef<CheckboxValue>
  isGroupMode: ComputedRef<boolean>
  groupProvide?: CheckboxGroupProvide
}
export const useCheckboxModel = (params: Params) => {
  const { cbModel, isGroupMode, groupProvide } = params

  const instance = useCurrentInstance<CheckboxPropsInner>()
  const props = instance.props
  const emit = instance.emit

  if (isGroupMode.value && props.value === undefined) {
    console.warn('[ui-library] [a-checkbox] 在复选框组模式下，单个复选框必须提供 value 属性')
  }

  const model = computed({
    get() {
      // 没有props.value 降级为单个复选框模式
      if (isGroupMode.value && props.value) {
        // 复选框组模式
        return groupProvide!.groupModel.value.includes(props.value)
      } else {
        // 单个复选框模式
        return cbModel.value === props.trueValue
      }
    },
    set(value) {
      // 没有props.value 降级为单个复选框模式
      if (isGroupMode.value && props.value) {
        // 复选框组模式
        // eslint-disable-next-line
        let targetValue: CheckboxValue[] = []
        const groupModelValue = groupProvide!.groupModel.value
        if (value) {
          targetValue = [...groupModelValue, props.value]
        } else {
          targetValue = groupModelValue.filter((item) => item !== props.value)
        }
        groupProvide!.groupModel.value = targetValue
        groupProvide!.changeEvent(targetValue)
      } else {
        // 单个复选框模式
        // eslint-disable-next-line
        let targetValue: CheckboxValue = ''
        if (value) {
          targetValue = props.trueValue
        } else {
          targetValue = props.falseValue
        }
        cbModel.value = targetValue
        emit('change', targetValue)
      }
    },
  })

  return { model }
}
