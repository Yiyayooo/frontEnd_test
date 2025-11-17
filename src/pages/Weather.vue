<template>
  <div class="weather">
    <h1>天气查询</h1>

    <div class="input-box">
      <input
        v-model="city"
        placeholder="请输入城市名"
        @keyup.enter="getWeather"
      />
      <button @click="getWeather">查询</button>
    </div>

    <div v-if="weather">
      <p>城市：{{ weather.city }}</p>
      <p>温度：{{ weather.temp }} °C</p>
      <p>天气：{{ weather.weather }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const city = ref("");
const weather = ref(null);

const getWeather = async () => {
  if (!city.value.trim()) return;

  try {
    const res = await fetch(
      `https://api.vvhan.com/api/weather?city=${city.value}`
    );
    const data = await res.json();
    weather.value = {
      city: data.city,
      temp: data.data.tem,
      weather: data.data.weather,
    };
  } catch (err) {
    alert("查询失败，请检查城市名");
  }
};
</script>

<style scoped>
.weather {
  padding: 24px;
}
.input-box {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
}
</style>
