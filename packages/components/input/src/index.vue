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
    <div :class="[ns.e('aside-wrapper')]"></div>
    <div :class="[ns.e('wrapper')]">
      <!-- 前缀区域 -->
      <div v-if="_prefix" :class="[ns.e('fix-wrapper'), ns.e('prefix')]">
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
      <div v-if="_suffix" :class="[ns.e('fix-wrapper'), ns.e('suffix')]">
        <!-- 小图标 -->
        <a-icon v-if="suffixIcon" :icon="suffixIcon"></a-icon>
        <!-- 文本内容 -->
        <span v-if="suffix">{{ suffix }}</span>
      </div>
    </div>
    <!-- 后置区域 -->
    <div :class="[ns.e('aside-wrapper')]"></div>
  </div>
</template>

<script setup lang="ts">
  import { AIcon } from '../../icon'
  import { useNamespace } from '@ui-library/hooks'
  import { computed, ref, type Component } from 'vue'

  interface Props {
    disabled?: boolean
    placeholder?: string
    maxLength?: number | string
    size?: 'default' | 'small' | 'large'
    round?: boolean
    prefixIcon?: string | Component
    suffixIcon?: string | Component
    prefix?: string
    suffix?: string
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
  const _prefix = computed(() => props.prefixIcon || props.prefix)
  const _suffix = computed(() => props.suffixIcon || props.suffix)
</script>

<style scoped></style>
