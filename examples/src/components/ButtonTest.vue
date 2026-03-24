<template>
  <p>基础按钮</p>
  <div class="row-gap">
    <a-button>默认</a-button>
    <a-button type="primary">主要</a-button>
    <a-button type="success">成功</a-button>
    <a-button type="warning">警告</a-button>
    <a-button type="error">错误</a-button>
  </div>
  <hr />

  <p>圆角按钮</p>
  <div class="row-gap">
    <a-button round>默认</a-button>
    <a-button type="primary" round>主要</a-button>
    <a-button type="success" round>成功</a-button>
    <a-button type="warning" round>警告</a-button>
    <a-button type="error" round>错误</a-button>
  </div>

  <p>禁用按钮</p>
  <div class="row-gap">
    <a-button disabled>默认</a-button>
    <a-button type="primary" disabled>主要</a-button>
    <a-button type="success" disabled>成功</a-button>
    <a-button type="warning" disabled>警告</a-button>
    <a-button type="error" disabled>错误</a-button>
  </div>
  <hr />

  <p>文字按钮</p>
  <div class="row-gap">
    <a-button text>默认</a-button>
    <a-button type="primary" text>主要</a-button>
    <a-button type="success" text>成功</a-button>
    <a-button type="warning" text>警告</a-button>
    <a-button type="error" text>错误</a-button>
  </div>

  <p>文字按钮-禁用</p>
  <div class="row-gap">
    <a-button text disabled>默认</a-button>
    <a-button type="primary" text disabled>主要</a-button>
    <a-button type="success" text disabled>成功</a-button>
    <a-button type="warning" text disabled>警告</a-button>
    <a-button type="error" text disabled>错误</a-button>
  </div>

  <p>文字按钮-加载</p>
  <div class="row-gap">
    <a-button text loading>默认</a-button>
    <a-button type="primary" text loading>主要</a-button>
    <a-button type="success" text loading>成功</a-button>
    <a-button type="warning" text loading>警告</a-button>
    <a-button type="error" text loading>错误</a-button>
  </div>
  <hr />

  <p>链接按钮</p>
  <div class="row-gap">
    <a-button link>默认</a-button>
    <a-button type="primary" link>主要</a-button>
    <a-button type="success" link>成功</a-button>
    <a-button type="warning" link>警告</a-button>
    <a-button type="error" link>错误</a-button>
  </div>

  <p>链接按钮-禁用</p>
  <div class="row-gap">
    <a-button link disabled>默认</a-button>
    <a-button type="primary" link disabled>主要</a-button>
    <a-button type="success" link disabled>成功</a-button>
    <a-button type="warning" link disabled>警告</a-button>
    <a-button type="error" link disabled>错误</a-button>
  </div>

  <p>链接按钮-加载</p>
  <div class="row-gap">
    <a-button link loading>默认</a-button>
    <a-button type="primary" link loading>主要</a-button>
    <a-button type="success" link loading>成功</a-button>
    <a-button type="warning" link loading>警告</a-button>
    <a-button type="error" link loading>错误</a-button>
  </div>
  <hr />

  <p>边框按钮</p>
  <div class="row-gap">
    <a-button border>默认</a-button>
    <a-button type="primary" border>主要</a-button>
    <a-button type="success" border>成功</a-button>
    <a-button type="warning" border>警告</a-button>
    <a-button type="error" border>错误</a-button>
  </div>

  <p>边框按钮-禁用</p>
  <div class="row-gap">
    <a-button border disabled>默认</a-button>
    <a-button type="primary" border disabled>主要</a-button>
    <a-button type="success" border disabled>成功</a-button>
    <a-button type="warning" border disabled>警告</a-button>
    <a-button type="error" border disabled>错误</a-button>
  </div>

  <p>边框按钮-加载</p>
  <div class="row-gap">
    <a-button border loading>默认</a-button>
    <a-button type="primary" border loading>主要</a-button>
    <a-button type="success" border loading>成功</a-button>
    <a-button type="warning" border loading>警告</a-button>
    <a-button type="error" border loading>错误</a-button>
  </div>
  <hr />

  <p>虚线边框按钮</p>
  <div class="row-gap">
    <a-button border dashed>默认</a-button>
    <a-button type="primary" border dashed>主要</a-button>
    <a-button type="success" border dashed>成功</a-button>
    <a-button type="warning" border dashed>警告</a-button>
    <a-button type="error" border dashed>错误</a-button>
  </div>

  <p>虚线边框按钮-禁用</p>
  <div class="row-gap">
    <a-button border dashed disabled>默认</a-button>
    <a-button type="primary" border dashed disabled>主要</a-button>
    <a-button type="success" border dashed disabled>成功</a-button>
    <a-button type="warning" border dashed disabled>警告</a-button>
    <a-button type="error" border dashed disabled>错误</a-button>
  </div>

  <p>虚线边框按钮-加载</p>
  <div class="row-gap">
    <a-button border dashed loading>默认</a-button>
    <a-button type="primary" border dashed loading>主要</a-button>
    <a-button type="success" border dashed loading>成功</a-button>
    <a-button type="warning" border dashed loading>警告</a-button>
    <a-button type="error" border dashed loading>错误</a-button>
  </div>
  <hr />

  <p>块级按钮</p>
  <div class="col-gap">
    <a-button block>默认</a-button>
    <a-button type="primary" block>主要</a-button>
    <a-button type="success" block>成功</a-button>
    <a-button type="warning" block>警告</a-button>
    <a-button type="error" block>错误</a-button>
  </div>

  <p>按钮尺寸</p>
  <div class="row-gap">
    <a-button>默认</a-button>
    <a-button type="primary" size="default">主要</a-button>
    <a-button type="success" size="large">成功</a-button>
    <a-button type="warning" size="small">警告</a-button>
    <a-button type="error" size="small">错误</a-button>
  </div>

  <p>圆形按钮</p>
  <div class="row-gap">
    <a-button circle>默认</a-button>
    <a-button type="primary" size="default" circle>主要</a-button>
    <a-button type="success" size="large" circle>成功</a-button>
    <a-button type="warning" size="small" circle>警告</a-button>
    <a-button type="error" size="small" circle>错误</a-button>
  </div>
  <div class="row-gap">
    <a-button circle icon="icon-fangda-xianxing"></a-button>
    <a-button type="primary" size="default" circle icon="icon-gouxuan-xianxing"></a-button>
    <a-button type="success" size="large" circle icon="icon-pc-xianxing"></a-button>
    <a-button type="warning" size="small" circle icon="icon-tianjia-xianxing"></a-button>
    <a-button type="error" size="small" circle icon="icon-liebiao-xianxing"></a-button>
  </div>

  <p>图标按钮</p>
  <div class="row-gap">
    <a-button icon="icon-fangda-xianxing">默认</a-button>
    <a-button type="primary" size="default" icon="icon-gouxuan-xianxing">主要</a-button>
    <a-button type="success" size="large" icon="icon-pc-xianxing">成功</a-button>
    <a-button type="warning" size="small" icon="icon-tianjia-xianxing">警告</a-button>
    <a-button type="error" size="small" icon="icon-liebiao-xianxing">错误</a-button>
  </div>
  <div class="row-gap">
    <a-button suffix-icon="icon-fangda-xianxing">默认</a-button>
    <a-button type="primary" suffix-icon="icon-gouxuan-xianxing">主要</a-button>
    <a-button type="success" suffix-icon="icon-pc-xianxing">成功</a-button>
    <a-button type="warning" suffix-icon="icon-tianjia-xianxing">警告</a-button>
    <a-button type="error" suffix-icon="icon-liebiao-xianxing">错误</a-button>
  </div>

  <p>加载按钮(手动触发)</p>
  <div class="row-gap">
    <a-button :loading="loading" @click="changeLoading">默认</a-button>
    <a-button type="primary" size="default" :loading="loading" @click="changeLoading"
      >主要</a-button
    >
    <a-button type="success" size="large" :loading="loading" @click="changeLoading">成功</a-button>
    <a-button type="warning" size="small" :loading="loading" @click="changeLoading">警告</a-button>
    <a-button type="error" size="small" :loading="loading" @click="changeLoading">错误</a-button>
  </div>

  <p>加载按钮(自动触发)</p>
  <div class="row-gap">
    <a-button :before-change="beforeChangeHandler">默认</a-button>
    <a-button type="primary" size="default" :before-change="beforeChangeHandler">主要</a-button>
    <a-button type="success" size="large" :before-change="beforeChangeHandler">成功</a-button>
    <a-button type="warning" size="small" :before-change="beforeChangeHandler">警告</a-button>
    <a-button type="error" size="small" :before-change="beforeChangeHandler">错误</a-button>
  </div>

  <p>group按钮组</p>
  <div class="row-gap">
    <a-button-group>
      <a-button>默认</a-button>
      <a-button type="primary">主要</a-button>
      <a-button type="success">成功</a-button>
      <a-button type="warning">警告</a-button>
      <a-button type="error">错误</a-button>
    </a-button-group>
  </div>

  <p>继承group按钮组属性</p>
  <div class="row-gap">
    <a-button-group size="small">
      <a-button>默认</a-button>
      <a-button type="primary">主要</a-button>
      <a-button type="success">成功</a-button>
      <a-button type="warning">警告</a-button>
      <a-button type="error">错误</a-button>
    </a-button-group>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue'

  // 按需导入Button组件
  // import { AButton } from '../../../packages'
  // 按需导入ButtonGroup组件
  // import { AButtonGroup } from '../../../packages'

  /* 加载按钮(手动触发) */
  const loading = ref(false)
  const changeLoading = () => {
    loading.value = true
    setTimeout(() => {
      loading.value = false
    }, 2000)
  }

  /* 加载按钮(自动触发) */
  const beforeChangeHandler = (): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('ok')
        resolve()
      }, 2000)
    })
  }
</script>

<style scoped>
  .row-gap {
    display: flex;
    column-gap: 10px;
    align-items: center;
    margin-bottom: 10px;
  }
  .col-gap {
    display: flex;
    flex-direction: column;
    gap: 10px 0;
  }
</style>
