import { useCheckboxState } from './use-checkbox-state'
import { useCheckboxGroup } from './use-checkbox-group'
import { useCheckboxModel } from './use-checkbox-model'
import type { ModelRef } from 'vue'
import type { CheckboxValue } from '../types'
import { useCheckboxEvent } from './use-checkbox-event'

interface Params {
  cbModel: ModelRef<CheckboxValue>
}

export const useCheckbox = (params: Params) => {
  const { cbModel } = params

  /* 注入来自CheckboxGroup的数据 */
  const { isGroupMode, groupProvide } = useCheckboxGroup()

  /* 数据绑定相关 */
  const { model, getValueFromModel, getGroupValueFromModel } = useCheckboxModel({
    cbModel,
    isGroupMode,
    groupProvide,
  })

  /* checkbox状态相关 */
  const { cbSize, cbType, isChecked, isDisabled, isLoading } = useCheckboxState({
    model,
    isGroupMode,
    groupProvide,
  })

  /* 事件相关 */
  const { clickEvent } = useCheckboxEvent({
    isGroupMode,
    groupProvide,
    isDisabled,
    isLoading,
    model,
    cbModel,
    getValueFromModel,
    getGroupValueFromModel,
  })

  return {
    cbSize,
    cbType,
    isChecked,
    isDisabled,
    model,
    isLoading,
    clickEvent,
  }
}
