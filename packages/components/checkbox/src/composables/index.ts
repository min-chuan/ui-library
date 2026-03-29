import { useCheckboxState } from './use-checkbox-state'
import { useCheckboxGroup } from './use-checkbox-group'

export const useCheckbox = () => {
  const { isGroupMode, groupProps } = useCheckboxGroup()

  const { cbSize, isChecked, isDisabled } = useCheckboxState({ isGroupMode, groupProps })

  return {
    cbSize,
    isChecked,
    isDisabled,
    isGroupMode,
    groupProps,
  }
}
