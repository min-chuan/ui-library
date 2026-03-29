export type CheckboxSize = 'small' | 'default' | 'large'

export interface CheckboxProps {
  tag?: string
  label?: string
  checked?: boolean
  disabled?: boolean
  type?: 'default' | 'primary' | 'success' | 'warning' | 'error'
  size?: CheckboxSize
}

export interface CheckboxGroupProps {
  size?: CheckboxSize
}
