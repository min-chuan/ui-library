<template>
  <component
    :is="tag"
    ref="checkboxRef"
    :class="[
      ns.b(),
      ns.is('checked', isChecked || indeterminate),
      ns.is('disabled', isDisabled || isLoading),
      ns.m(cbType),
      ns.m('size', cbSize),
      ns.is('loading', isLoading),
    ]"
    @click="clickEvent"
  >
    <!-- 复选框容器 -->
    <span :class="[ns.e('wrapper')]">
      <!-- 真实复选框 -->
      <input
        v-model="model"
        :class="[ns.e('input')]"
        type="checkbox"
        :value="value"
        :disabled="isDisabled || isLoading"
      />
      <!-- 模拟复选框 -->
      <span :class="[ns.e('inner')]">
        <!-- 加载图标 -->
        <a-icon
          v-if="isLoading"
          :icon="Loader"
          :class="[ns.e('icon-loading'), ns.is('loading-animate', isLoading)]"
        ></a-icon>
        <template v-else>
          <a-icon v-if="indeterminate" :icon="Minus" :class="[ns.e('icon-check')]"></a-icon>
          <!-- 选中图标 -->
          <a-icon v-else :icon="Check" :class="[ns.e('icon-check')]"></a-icon>
        </template>
      </span>
    </span>
    <!-- label描述文本 -->
    <span :class="[ns.e('label')]">
      <slot>{{ label }}</slot>
    </span>
  </component>
</template>

<script setup lang="ts">
  import { useNamespace } from '@ui-library/hooks'
  import { Check, Loader, Minus } from '@ui-library/icons'
  import { useCheckbox } from './composables'
  import type { CheckboxProps, CheckboxValue } from './types'

  defineOptions({ name: 'a-checkbox' })
  const props = withDefaults(defineProps<CheckboxProps>(), {
    tag: 'label',
    label: undefined,
    checked: false,
    disabled: undefined,
    type: undefined,
    size: undefined,
    trueValue: true,
    falseValue: false,
    value: undefined,
    loading: false,
    beforeChange: undefined,
    all: false,
    indeterminate: false,
  })

  export type CheckboxPropsInner = typeof props

  const ns = useNamespace('checkbox')

  const cbModel = defineModel<CheckboxValue>({ default: false })
  // 如果外部传入了 checked 属性，则使用它来初始化 cbModel 的值
  const initialCbModel = () => {
    if (cbModel.value === false) {
      cbModel.value = props.checked ? props.trueValue : props.falseValue
    }
  }
  initialCbModel()

  const { cbSize, cbType, isChecked, isDisabled, model, isLoading, clickEvent } = useCheckbox({
    cbModel,
  })

  defineEmits<{
    change: [value: CheckboxValue]
    click: [e: MouseEvent]
  }>()
</script>

<style scoped></style>
