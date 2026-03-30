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

  const model = computed({
    get() {
      return cbModel.value === props.trueValue
    },
    set(value) {
      if (value) {
        cbModel.value = props.trueValue
      } else {
        cbModel.value = props.falseValue
      }
    },
  })

  return { model }
}
