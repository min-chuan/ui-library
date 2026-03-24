<template>
  <p>基础图标</p>
  <a-button @click="changeColor">change color</a-button>
  <a-button @click="changeSize">change size</a-button>
  <div class="row-gap">
    <a-icon :color="color" :size="size">
      <span class="iconfont icon-fangda-xianxing"></span>
    </a-icon>
  </div>
  <hr />
</template>

<script setup lang="ts">
  import { ref } from 'vue'

  // 按需导入
  // import { AIcon } from '@ui-library/components'

  const color = ref('red')
  const changeColor = () => {
    color.value = color.value === 'red' ? 'black' : 'red'
  }

  const size = ref(30)
  const changeSize = () => {
    size.value += 5
  }
</script>

<style scoped></style>
