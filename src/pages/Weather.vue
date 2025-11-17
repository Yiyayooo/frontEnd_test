<template>
  <div class="weather">
    <h1>天气查询</h1>

    <div class="input-box">
      <input v-model="city" placeholder="请输入城市名" @keyup.enter="getWeather" />
      <button @click="getWeather">查询</button>
    </div>

    <div v-if="weather" class="card">
      <h2>{{ weather.city }} {{ weather.weather }} <span class="icon">{{ weatherIcon }}</span></h2>
      <p>当前温度：{{ weather.temp }}°C</p>
      <p>最高温：{{ weather.maxTemp }}°C / 最低温：{{ weather.minTemp }}°C</p>
      <p>湿度：{{ weather.humidity }}%</p>
      <p>风速：{{ weather.wind }} km/h</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const mockWeatherData = {
  北京: { temp: 22, maxTemp: 25, minTemp: 18, humidity: 60, wind: 10, weather: '多云' },
  上海: { temp: 28, maxTemp: 30, minTemp: 25, humidity: 70, wind: 12, weather: '晴' },
  广州: { temp: 32, maxTemp: 35, minTemp: 28, humidity: 80, wind: 8, weather: '小雨' },
  深圳: { temp: 30, maxTemp: 33, minTemp: 27, humidity: 75, wind: 6, weather: '晴' },
}

const city = ref('北京')
const weather = ref(null)

const weatherIcon = computed(() => {
  if (!weather.value) return ''
  const w = weather.value.weather
  if (w.includes('晴')) return '☀️'
  if (w.includes('云')) return '☁️'
  if (w.includes('雨')) return '🌧️'
  if (w.includes('雪')) return '❄️'
  if (w.includes('雾') || w.includes('霾')) return '🌫️'
  return '🌈'
})

const getWeather = () => {
  if (!city.value.trim()) return
  const data = mockWeatherData[city.value]
  if (data) {
    weather.value = { city: city.value, ...data }
  } else {
    alert('查询失败，请检查城市名')
    weather.value = null
  }
}

onMounted(() => { getWeather() })
</script>

<style scoped>
.weather {
  max-width: 500px;
  margin: 0 auto;
  padding: 24px;
  color: #fff;
  font-family: Arial, sans-serif;
}

h1 { text-align: center; margin-bottom: 20px; }

.input-box {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.input-box input {
  flex: 1;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #555;
  background: #111;
  color: #fff;
}

.input-box button {
  padding: 10px 16px;
  border-radius: 8px;
  border: 1px solid #fff;
  cursor: pointer;
  background: #fff;
  color: #111;
  transition: all 0.2s;
}
.input-box button:hover {
  background: #111;
  color: #fff;
}

.card {
  background: #222;
  padding: 16px 20px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.6);
}

.card h2 { font-size: 20px; margin-bottom: 10px; }
.card p { margin: 6px 0; font-size: 16px; }

.icon { font-size: 24px; margin-left: 8px; }

@media (max-width: 480px) {
  .input-box { flex-direction: column; }
  .input-box button { width: 100%; }
}

</style>
