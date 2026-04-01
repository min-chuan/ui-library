<template>
  <div :class="[ns.b(), ns.is('horizontal', isHorzontal)]">
    <!-- 全选 -->
    <div :class="[ns.e('label')]">
      <ACheckbox
        v-model="isAllChecked"
        all
        :disabled="disabled"
        :type="type"
        :size="size"
        :indeterminate="indeterminate"
        @change="changeHandler"
      >
        {{ text }}
      </ACheckbox>
    </div>

    <!-- 可选项 -->
    <div :class="[ns.e('options')]"></div>
    <ACheckboxGroup v-model="allModel" :disabled="disabled" :size="size" :type="type">
      <slot></slot>
    </ACheckboxGroup>
  </div>
</template>

<script setup lang="ts">
  import { ACheckbox, ACheckboxGroup } from '@ui-library/components'

  import { useNamespace } from '@ui-library/hooks'
  import { computed, ref, toRaw, watch, watchEffect, type VNode } from 'vue'
  import type { CheckboxAllProps, CheckboxValue } from './types'
  defineOptions({
    name: 'a-checkbox-all',
  })
  const ns = useNamespace('checkbox-all')

  const props = withDefaults(defineProps<CheckboxAllProps>(), {
    direction: 'vertical',
    size: undefined,
    type: undefined,
    text: '全选',
    disabled: undefined,
  })

  /* 数据绑定 */
  const allModel = defineModel<CheckboxValue[]>({ default: () => [] })

  /* 所有可选项 */
  const slots = defineSlots<{ default: () => VNode[] }>()
  const options = computed(() => {
    if (slots.default) {
      return slots
        .default()
        .filter((item: any) => item.type.name === 'a-checkbox' && item.props.value !== undefined)
        .map((item: any) => item.props.value as CheckboxValue)
    }
    return [] as CheckboxValue[]
  })

  /* 中间状态 */
  const indeterminate = ref(false)

  /* 全选状态 */
  const isAllChecked = ref(false)

  /* 设置选中状态 */
  watchEffect(() => {
    const checkedLength = allModel.value.length
    const allLength = options.value.length

    indeterminate.value = checkedLength < allLength && checkedLength > 0
    isAllChecked.value = checkedLength === allLength
  })

  /* 事件相关 */
  const emit = defineEmits<{ change: [value: CheckboxValue[], isAllChecked: boolean] }>()
  watch(allModel, (value) => {
    emit('change', toRaw(value), isAllChecked.value)
  })

  /* 全选与反选 */
  const changeHandler = (value: CheckboxValue) => {
    let val = value as boolean
    let result: CheckboxValue[] = []
    if (val) {
      result = options.value
    }
    allModel.value = result
  }

  /* direction */
  const isHorzontal = computed(() => props.direction === 'horizontal')
</script>

<style scoped></style>
