import type { InjectionKey } from 'vue'
import type { CheckboxGroupProvide, CheckboxAllProvide } from './types'

export const CHECKBOX_GROUP_PROVIDE = Symbol() as InjectionKey<CheckboxGroupProvide>

export const CHECKBOX_ALL_PROVIDE = Symbol() as InjectionKey<CheckboxAllProvide>
