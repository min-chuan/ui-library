<template>
  <div :class="[ns.b()]">
    <!-- 前置区域 -->
    <div :class="[ns.e('aside-wrapper')]"></div>
    <div :class="[ns.e('wrapper')]">
      <!-- 前缀区域 -->
      <input :class="[ns.e('inner')]" type="text" placeholder="请输入内容" />
      <!-- 后缀区域 -->
    </div>
    <!-- 后置区域 -->
    <div :class="[ns.e('aside-wrapper')]"></div>
  </div>
</template>

<script setup lang="ts">
  import { useNamespace } from '@ui-library/hooks'

  defineOptions({
    name: 'a-input',
  })
  const ns = useNamespace('input')
</script>

<style scoped></style>
