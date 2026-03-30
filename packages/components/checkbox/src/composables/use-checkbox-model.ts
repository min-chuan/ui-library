import { computed, type ModelRef } from 'vue'
import type { CheckboxValue } from '../types'
import { useCurrentInstance } from '@ui-library/hooks'
import type { CheckboxPropsInner } from '../index.vue'
// 数据处理模块

interface Params {
  cbModel: ModelRef<CheckboxValue>
}
export const useCheckboxModel = (params: Params) => {
  const { cbModel } = params

  const instance = useCurrentInstance<CheckboxPropsInner>()
  const props = instance.props
  const emit = instance.emit

  const model = computed({
    get() {
      return cbModel.value === props.trueValue
    },
    set(value) {
      // eslint-disable-next-line
      let targetValue: CheckboxValue = value
      if (value) {
        targetValue = props.trueValue
      } else {
        targetValue = props.falseValue
      }
      cbModel.value = targetValue
      emit('change', targetValue)
    },
  })

  return { model }
}
