<template>
  <nav class="navbar">
    <router-link to="/" class="logo">我的作品集</router-link>
    <div class="nav-links">
      <router-link to="/">首页</router-link>
      <router-link to="/tasks">任务管理</router-link>
      <router-link to="/weather">天气查询</router-link>
    </div>
  </nav>
</template>

<script setup></script>

<style scoped>
.navbar {
  width: 100%;
  background-color: #111; /* 黑色 */
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid #333;
}

.logo {
  font-size: 20px;
  font-weight: bold;
  color: #fff;
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 20px;
}

.nav-links a {
  color: #fff;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}
.nav-links a:hover { color: #bbb; }

@media (max-width: 480px) {
  .navbar { flex-direction: column; align-items: flex-start; gap: 10px; }
  .nav-links { flex-direction: column; gap: 8px; width: 100%; }
}
</style>
