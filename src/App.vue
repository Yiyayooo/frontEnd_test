<template>
  <div>
    <nav class="nav">
      <router-link to="/">首页</router-link>
      <router-link to="/tasks">任务管理</router-link>
      <router-link to="/weather">天气查询</router-link>
    </nav>

    <router-view></router-view>
  </div>
</template>

<style>
.nav {
  display: flex;
  gap: 20px;
  padding: 16px;
  background: #f5f5f5;
}
.nav a {
  text-decoration: none;
  color: #333;
  font-weight: 600;
}
.nav a.router-link-active {
  color: #42b983;
}
</style>

