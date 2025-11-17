<template>
  <div id="app">
    <div class="overlay">
      <NavBar />
      <transition name="fade" mode="out-in">
        <router-view />
      </transition>
    </div>
  </div>
</template>

<script setup>
import NavBar from './components/NavBar.vue'
</script>

<style>
/* 全局重置 */
html, body {
  margin: 0;
  padding: 0;
  height: 100%;
  width: 100%;
  background-color: #111; /* 黑色背景 */
  color: #fff; /* 默认文字白色 */
  font-family: Arial, sans-serif;
  box-sizing: border-box;
}

*, *::before, *::after {
  box-sizing: inherit;
}

/* 页面淡入动画 */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

/* overlay 遮罩层 */
.overlay {
  min-height: 100vh;
  width: 100%;
  margin: 0;
  padding-top: 60px; /* 导航栏高度 */
}

</style>
