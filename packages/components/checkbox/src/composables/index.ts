import { useCheckboxState } from './use-checkbox-state'
import { useCheckboxGroup } from './use-checkbox-group'
import { useCheckboxModel } from './use-checkbox-model'
import type { ModelRef } from 'vue'
import type { CheckboxValue } from '../types'

interface Params {
  cbModel: ModelRef<CheckboxValue>
}

export const useCheckbox = (params: Params) => {
  const { cbModel } = params
  const { model } = useCheckboxModel({ cbModel })

  const { isGroupMode, groupProps } = useCheckboxGroup()

  const { cbSize, isChecked, isDisabled } = useCheckboxState({
    isGroupMode,
    groupProps,
    model,
  })

  return {
    cbSize,
    isChecked,
    isDisabled,
    isGroupMode,
    groupProps,
    model,
  }
}
