import { computed, type ModelRef } from 'vue'
// 数据处理模块

interface Params {
  cbModel: ModelRef<string | number | boolean>
}
export const useCheckboxModel = (params: Params) => {
  const { cbModel } = params

  const model = computed({
    get() {
      return cbModel.value
    },
    set(value) {
      cbModel.value = value
    },
  })

  return { model }
}
