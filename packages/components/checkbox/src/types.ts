import type { ModelRef, ToRefs } from 'vue'
import type { LooseRequired } from '@ui-library/utils/types/common'

export type CheckboxSize = 'small' | 'default' | 'large'
export type CheckboxValue = string | boolean | number

export interface CheckboxProps {
  tag?: string
  label?: string
  checked?: boolean
  disabled?: boolean
  type?: 'default' | 'primary' | 'success' | 'warning' | 'error'
  size?: CheckboxSize
  trueValue?: CheckboxValue
  falseValue?: CheckboxValue
  value?: CheckboxValue
  loading?: boolean
  beforeChange?: (newValue: CheckboxValue, oldValue: CheckboxValue) => Promise<void>
  all?: boolean
  indeterminate?: boolean
}

export interface CheckboxGroupProps {
  size?: CheckboxSize
  beforeChange?: (newValue: CheckboxValue[], oldValue: CheckboxValue[]) => Promise<void>
}

export type CheckboxGroupProvide = ToRefs<LooseRequired<CheckboxGroupProps>> & {
  groupModel: ModelRef<CheckboxValue[]>
  changeEvent: (value: CheckboxValue[]) => void
}

export interface CheckboxAllProps {
  direction?: 'vertical' | 'horizontal'
}
