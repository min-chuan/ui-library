<template>
  <div :class="[ns.b(), ns.is('focus', _isFocus)]">
    <!-- 前置区域 -->
    <div :class="[ns.e('aside-wrapper')]"></div>
    <div :class="[ns.e('wrapper')]">
      <!-- 前缀区域 -->
      <input
        :class="[ns.e('inner')]"
        type="text"
        placeholder="请输入内容"
        @focus="focusHandler"
        @blur="blurHandler"
      />
      <!-- 后缀区域 -->
    </div>
    <!-- 后置区域 -->
    <div :class="[ns.e('aside-wrapper')]"></div>
  </div>
</template>

<script setup lang="ts">
  import { useNamespace } from '@ui-library/hooks'
  import { ref } from 'vue'

  defineOptions({
    name: 'a-input',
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
</script>

<style scoped></style>
