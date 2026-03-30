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
}

export interface CheckboxGroupProps {
  size?: CheckboxSize
}
