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

  <p>Svg 图标</p>
  <div class="row-gap">
    <a-icon :color="color" :size="size">
      <Activity />
    </a-icon>
    <a-icon :color="color" :size="size">
      <Tv />
    </a-icon>
    <a-icon :color="color" :size="size">
      <Cast />
    </a-icon>
  </div>
  <hr />

  <p>Button组件中使用Icon组件</p>
  <div class="row-gap">
    <a-button type="primary">
      <a-icon>
        <span class="iconfont icon-fangda-xianxing"></span>
      </a-icon>
      按钮
      <a-icon>
        <Tv />
      </a-icon>
    </a-button>

    <a-button type="primary">
      <a-icon icon="icon-fangda-xianxing" />
      按钮
      <a-icon :icon="Tv" />
    </a-button>
  </div>
</template>

<script setup lang="ts">
  import { Activity, Tv, Cast } from '@ui-library/icons'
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
