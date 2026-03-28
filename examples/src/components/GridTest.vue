<template>
  <h3>Row</h3>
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

  <h3>Row - offset 偏移量</h3>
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
