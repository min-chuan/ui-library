<template>
  <div
    :class="[
      ns.b(),
      ns.is('focus', _isFocus),
      ns.is('disabled', disabled),
      ns.m('size', size),
      ns.is('round', round),
    ]"
  >
    <!-- 前置区域 -->
    <div v-if="_isPrepend" :class="[ns.e('aside-wrapper'), ns.e('prepend')]">
      <slot v-if="$slots.prepend" name="prepend"> </slot>
      <span v-if="prepend" :class="[ns.e('prepend-text')]">{{ prepend }}</span>
    </div>
    <div :class="[ns.e('wrapper'), ns.is('prepend', _isPrepend), ns.is('append', _isAppend)]">
      <!-- 前缀区域 -->
      <div v-if="_isPrefix" :class="[ns.e('fix-wrapper'), ns.e('prefix')]">
        <!-- 小图标 -->
        <a-icon v-if="prefixIcon" :icon="prefixIcon"></a-icon>
        <!-- 文本内容 -->
        <span v-if="prefix">{{ prefix }}</span>
      </div>
      <input
        type="text"
        :placeholder="placeholder"
        :class="[ns.e('inner')]"
        :disabled="disabled"
        :maxlength="maxLength"
        @focus="focusHandler"
        @blur="blurHandler"
      />
      <!-- 后缀区域 -->
      <div v-if="_isSuffix" :class="[ns.e('fix-wrapper'), ns.e('suffix')]">
        <!-- 小图标 -->
        <a-icon v-if="suffixIcon" :icon="suffixIcon"></a-icon>
        <!-- 文本内容 -->
        <span v-if="suffix">{{ suffix }}</span>
      </div>
    </div>
    <!-- 后置区域 -->
    <div v-if="_isAppend" :class="[ns.e('aside-wrapper'), ns.e('append')]">
      <slot v-if="$slots.append" name="append"> </slot>
      <span v-if="append" :class="[ns.e('append-text')]">{{ append }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { AIcon } from '../../icon'
  import { useNamespace } from '@ui-library/hooks'
  import { computed, provide, ref, useSlots, type Component } from 'vue'

  interface Props {
    disabled?: boolean
    placeholder?: string
    maxLength?: number | string
    size?: 'default' | 'small' | 'large'
    round?: boolean
    // 前置后置图标
    prefixIcon?: string | Component
    suffixIcon?: string | Component
    // 前置后置内容
    prefix?: string
    suffix?: string
    // 前置后置文本内容
    prepend?: string
    append?: string
  }
  defineOptions({
    name: 'a-input',
  })
  const props = withDefaults(defineProps<Props>(), {
    disabled: false,
    placeholder: '请输入内容',
    maxLength: undefined,
    size: 'default',
    round: false,
    prefixIcon: undefined,
    suffixIcon: undefined,
    prefix: undefined,
    suffix: undefined,
    prepend: undefined,
    append: undefined,
  })
  const ns = useNamespace('input')

  // 焦点相关
  const _isFocus = ref(false)
  const focusHandler = () => {
    _isFocus.value = true
  }
  const blurHandler = () => {
    _isFocus.value = false
  }

  // 前缀与后缀
  const _isPrefix = computed(() => props.prefixIcon || props.prefix)
  const _isSuffix = computed(() => props.suffixIcon || props.suffix)

  /* 前置与后置 */
  const slots = useSlots()
  const _isPrepend = computed(() => !!(slots.prepend || props.prepend))
  const _isAppend = computed(() => !!(slots.append || props.append))

  // 提供尺寸数据
  provide('groupSize', props.size)
</script>

<style scoped></style>
