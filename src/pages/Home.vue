<template>
  <div class="home">
    <h1>欢迎来到我的前端项目展示</h1>

    <!-- 自我介绍卡片 -->
    <div class="intro-card">
      <div class="intro-content">
        <p><strong>姓名：</strong>王梦瑶</p>
        <p><strong>联系方式：</strong>15893709756</p>
        <p><strong>邮箱：</strong>wmy15893709756@foxmail.com</p>
        <p><strong>毕业院校：</strong>长春理工大学</p>
        <p><strong>专业：</strong>计算机技术</p>
        <p><strong>研究方向：</strong>图像处理、超分辨率重建</p>
        <p><strong>技能：</strong>Vue3、HTML/CSS/JS、Python</p>
        <p><strong>英语能力：</strong>CET-6、可以阅读英文文献</p>
        <p><strong>学术成果：</strong>《用于遥感图像超分辨率重建的轻量多尺度特征融合网络》——激光杂志（北大核心）已录用</p>
      </div> 

      <!-- 右上角悬浮头像 -->
      <div class="avatar">
        <img src="@/assets/avatar.jpg" alt="头像"/>
      </div>
    </div>

    <!-- 页面导航按钮 -->
    <div class="nav-buttons">
      <router-link to="/tasks"><button>任务管理</button></router-link>
      <router-link to="/weather"><button>天气查询</button></router-link>
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
/* 页面整体样式 */
.home {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px;
  color: #fff;
  font-family: Arial, sans-serif;
}

h1 {
  margin-bottom: 24px;
}

/* 自我介绍卡片 */
.intro-card {
  position: relative; /* 父容器相对定位 */
  background: #222; 
  padding: 24px;
  border-radius: 12px;
  margin-bottom: 24px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.6);
  text-align: left;
}

/* 自我介绍内容 */
.intro-content p {
  margin: 6px 0;
  font-size: 16px;
  color: #fff;
  line-height: 1.6;
}

/* 右上角头像 */
.avatar {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 80px;
  height: 80px;
  border-radius: 8px;
  overflow: hidden;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 页面导航按钮 */
.nav-buttons {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: center;
}

.nav-buttons button {
  background: #fff;
  color: #111;
  border: 1px solid #fff;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.2s;
}

.nav-buttons button:hover {
  background: #111;
  color: #fff;
  border: 1px solid #fff;
}

/* 手机端自适应 */
@media (max-width: 480px) {
  .intro-card {
    text-align: center;
    padding: 16px;
  }
  .avatar {
    top: 12px;
    right: 12px;
    width: 60px;
    height: 60px;
  }
  .nav-buttons button {
    width: 100%;
    margin-bottom: 10px;
  }
}
</style>
