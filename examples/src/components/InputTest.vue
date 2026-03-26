<template>
  <p>输入框</p>
  <div class="col-gap">
    <a-input></a-input>
  </div>
  <hr />

  <p>输入框-禁用</p>
  <div class="col-gap">
    <a-input v-model="value" disabled></a-input>
    <a-input v-model="value" disabled password></a-input>
    <a-input v-model="value" disabled clearable></a-input>
  </div>
  <hr />

  <p>输入框-placeholder & maxLength</p>
  <div class="col-gap">
    <a-input placeholder="请输入11位手机号" :max-length="11"></a-input>
  </div>
  <hr />

  <p>输入框-尺寸</p>
  <div class="col-gap">
    <a-input></a-input>
    <a-input size="small"></a-input>
    <a-input size="large"></a-input>
  </div>
  <hr />

  <p>输入框-圆角</p>
  <div class="col-gap">
    <a-input round></a-input>
    <a-input size="small" round></a-input>
    <a-input size="large" round></a-input>
  </div>
  <hr />

  <p>输入框-前缀、后缀icon图标</p>
  <div class="col-gap">
    <a-input size="small" prefix-icon="icon-fangda-xianxing"></a-input>
    <a-input :suffix-icon="Tv"></a-input>
    <a-input size="large" prefix-icon="icon-fangda-xianxing" :suffix-icon="Tv"></a-input>
  </div>
  <hr />

  <p>输入框-前缀、后缀文本内容</p>
  <div class="col-gap">
    <a-input prefix="￥" suffix="RMB"></a-input>
  </div>
  <hr />

  <p>输入框-前置、后置区域</p>
  <div class="col-gap">
    <a-input>
      <!-- 前置 -->
      <template #prepend>
        <a-icon icon="icon-fangda-xianxing" />
      </template>
      <!-- 后置 -->
      <template #append>
        <a-icon icon="icon-fangda-xianxing" />
      </template>
    </a-input>
    <a-input>
      <!-- 前置 -->
      <template #prepend>
        <a-button type="primary">提交</a-button>
      </template>
      <!-- 后置 -->
      <template #append>
        <a-button type="primary">提交</a-button>
      </template>
    </a-input>
    <a-input>
      <!-- 前置 -->
      <template #prepend>
        <a-icon icon="icon-fangda-xianxing" />
      </template>
      <!-- 后置 -->
      <template #append>
        <a-button type="primary">提交</a-button>
      </template>
    </a-input>
  </div>

  <p>输入框-前置、后置文本</p>
  <div class="col-gap">
    <a-input prepend="https://" append=".com"></a-input>
  </div>
  <hr />

  <p>输入框-前置、后置按钮尺寸</p>
  <div class="col-gap">
    <a-input>
      <!-- 前置 -->
      <template #prepend>
        <a-button type="primary">提交</a-button>
      </template>
      <!-- 后置 -->
      <template #append>
        <a-button type="primary">提交</a-button>
      </template>
    </a-input>
    <a-input size="small">
      <!-- 前置 -->
      <template #prepend>
        <a-button type="primary">提交</a-button>
      </template>
      <!-- 后置 -->
      <template #append>
        <a-button type="primary">提交</a-button>
      </template>
    </a-input>
    <a-input size="large">
      <!-- 前置 -->
      <template #prepend>
        <a-button type="primary">提交</a-button>
      </template>
      <!-- 后置 -->
      <template #append>
        <a-button type="primary">提交</a-button>
      </template>
    </a-input>
  </div>
  <hr />

  <p>输入框-密码框</p>
  <div class="col-gap">
    <a-input password></a-input>
    <a-input password clearable></a-input>
  </div>
  <hr />

  <p>输入框-数据双向绑定</p>
  <div class="col-gap">
    <a-input v-model="value" @input="handleInput"></a-input>
    {{ value }}
  </div>
  <hr />

  <p>输入框-清空</p>
  <div class="col-gap">
    <a-input clearable @input="handleInput2" @clear="handleClear"></a-input>
  </div>
  <hr />

  <br />
  <br />
  <br />
  <br />
  <br />
  <br />
  <br />
</template>

<script setup lang="ts">
  // import AInput from '@ui-library/components/input'
  import { Tv } from '@ui-library/icons'
  import { ref } from 'vue'

  /* 数据双向绑定 */
  const value = ref('hello')
  const handleInput = (value: string, e: InputEvent) => {
    console.log(value)
    console.log(e)
  }

  /* 清空 */
  const handleInput2 = (value: string) => {
    console.log(value)
  }
  const handleClear = () => {
    console.log('清空')
  }
</script>

<style scoped></style>
