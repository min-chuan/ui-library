import { useCurrentInstance } from '@ui-library/hooks/use-current-instance'
import { computed } from 'vue'
import { CheckboxProps } from '../types'

export const useCheckboxState = () => {
  const instance = useCurrentInstance<CheckboxProps>()

  // 获取size尺寸
  const cbSize = computed(() => instance.props.size)

  return {
    cbSize,
  }
}
