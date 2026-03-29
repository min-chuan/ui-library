import type { InjectionKey, ComputedRef } from 'vue'
import type { CheckboxGroupProps } from './types'

export const CHECKBOX_GROUP_PROPS = Symbol() as InjectionKey<ComputedRef<CheckboxGroupProps>>
