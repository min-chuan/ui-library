<template>
  <h3>Col - span</h3>
  <div class="col-gap">
    <a-row>
      <a-col :span="24">24</a-col>
    </a-row>
    <a-row>
      <a-col :span="12">12</a-col>
      <a-col :span="12">12</a-col>
    </a-row>
    <a-row>
      <a-col :span="8">8</a-col>
      <a-col :span="8">8</a-col>
      <a-col :span="8">8</a-col>
    </a-row>
    <a-row>
      <a-col :span="6">6</a-col>
      <a-col :span="6">6</a-col>
      <a-col :span="6">6</a-col>
      <a-col :span="6">6</a-col>
    </a-row>
    <a-row>
      <a-col :span="4">4</a-col>
      <a-col :span="4">4</a-col>
      <a-col :span="4">4</a-col>
      <a-col :span="4">4</a-col>
      <a-col :span="4">4</a-col>
      <a-col :span="4">4</a-col>
    </a-row>
  </div>
  <hr />

  <h3>Row - gutter 列间隔</h3>
  <div class="col-gap">
    <a-row :gutter="20">
      <a-col :span="6">6</a-col>
      <a-col :span="6">6</a-col>
      <a-col :span="6">6</a-col>
      <a-col :span="6">6</a-col>
    </a-row>
  </div>

  <h3>Col - offset 偏移量</h3>
  <div class="col-gap">
    <a-row :gutter="20">
      <a-col :span="6">6</a-col>
      <a-col :span="6" :offset="3">6</a-col>
    </a-row>
  </div>
  <hr />

  <h3>Row - gap 行间距</h3>
  <div class="col-gap">
    <a-row :gutter="20" :gap="10">
      <a-col :span="6">6</a-col>
      <a-col :span="6">6</a-col>
      <a-col :span="6">6</a-col>
      <a-col :span="6">6</a-col>
      <a-col :span="6">6</a-col>
      <a-col :span="6">6</a-col>
      <a-col :span="6">6</a-col>
    </a-row>
  </div>
  <hr />

  <h3>Row - justify</h3>
  <div class="col-gap">
    <a-row justify="space-around">
      <a-col :span="6">6</a-col>
      <a-col :span="6">6</a-col>
      <a-col :span="6">6</a-col>
    </a-row>
  </div>
  <hr />

  <h3>Container</h3>
  <div class="col-gap">
    <a-container>
      <a-aside width="200"></a-aside>
      <a-container>
        <a-header height="80"></a-header>
        <a-main></a-main>
        <a-footer height="80"></a-footer>
      </a-container>
    </a-container>
  </div>
  <hr />

  <h3>Container - direction</h3>
  <div class="col-gap">
    <a-container>
      <a-aside width="200"></a-aside>
      <a-container direction="vertical">
        <a-header height="80"></a-header>
        <a-main></a-main>
        <a-footer height="80"></a-footer>
      </a-container>
    </a-container>
  </div>
  <hr />

  <h3>Container - direction 自动判断</h3>
  <div class="col-gap">
    <a-container>
      <a-aside width="200"></a-aside>
      <a-container>
        <a-header height="80"></a-header>
        <a-main></a-main>
        <a-footer height="80"></a-footer>
      </a-container>
    </a-container>
  </div>

  <h3>Container - 非直接子节点警告</h3>
  <div class="col-gap">
    <a-aside></a-aside>
    <a-container>
      <a-aside>
        <a-header></a-header>
        <a-main></a-main>
        <a-footer></a-footer>
      </a-aside>
    </a-container>
  </div>
  <hr />
</template>

<script setup lang="ts"></script>

<style scoped>
  .a-col {
    background-color: #ccc;
    &:nth-child(odd) {
      background-color: #eee;
    }
  }
</style>
