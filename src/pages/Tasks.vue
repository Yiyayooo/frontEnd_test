<template>
  <div class="tasks">
    <h1>任务管理</h1>

    <div class="input-box">
      <input v-model="newTask" placeholder="请输入任务" @keyup.enter="addTask" />
      <button @click="addTask">添加</button>
      <button @click="clearTasks" v-if="tasks.length">清空全部</button>
    </div>

    <div class="filter">
      <button @click="filter='all'" :class="{ active: filter==='all' }">全部</button>
      <button @click="filter='done'" :class="{ active: filter==='done' }">已完成</button>
      <button @click="filter='undone'" :class="{ active: filter==='undone' }">未完成</button>
    </div>

    <ul>
      <li v-for="(task, index) in filteredTasks" :key="index">
        <span :class="{ done: task.done }" @click="toggleTask(index)">{{ task.text }}</span>
        <button @click="deleteTask(index)">删除</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'

const newTask = ref('')
const tasks = ref(JSON.parse(localStorage.getItem('tasks') || '[]'))
const filter = ref('all')

watch(tasks, (val) => {
  localStorage.setItem('tasks', JSON.stringify(val))
}, { deep: true })

const addTask = () => {
  if (!newTask.value.trim()) return
  tasks.value.push({ text: newTask.value, done: false })
  newTask.value = ''
}

const toggleTask = (index) => {
  tasks.value[index].done = !tasks.value[index].done
}

const deleteTask = (index) => {
  tasks.value.splice(index, 1)
}

const clearTasks = () => {
  if (confirm('确定清空所有任务吗？')) tasks.value = []
}

const filteredTasks = computed(() => {
  if (filter.value === 'all') return tasks.value
  if (filter.value === 'done') return tasks.value.filter(t => t.done)
  if (filter.value === 'undone') return tasks.value.filter(t => !t.done)
})
</script>

<style scoped>
.tasks {
  max-width: 600px;
  margin: 0 auto;
  padding: 24px;
  color: #fff;
  font-family: Arial, sans-serif;
}

h1 { text-align: center; margin-bottom: 20px; }

.input-box {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 16px;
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

.filter {
  display: flex;
  gap: 10px;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 16px;
}

.filter button {
  padding: 8px 16px;
  border-radius: 6px;
  border: 1px solid #fff;
  cursor: pointer;
  background: #111;
  color: #fff;
  transition: all 0.2s;
}
.filter button.active,
.filter button:hover {
  background: #fff;
  color: #111;
}

ul li {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  padding: 12px 16px;
  border-radius: 10px;
  background: #222;
  box-shadow: 0 2px 6px rgba(0,0,0,0.6);
  align-items: center;
}

.done { text-decoration: line-through; color: #888; cursor: pointer; }

ul li button {
  background: #fff;
  border: 1px solid #fff;
  color: #111;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
}
ul li button:hover {
  background: #111;
  color: #fff;
}

@media (max-width: 480px) {
  .input-box { flex-direction: column; }
  .input-box button { width: 100%; }
  .filter button { flex: 1; }
  ul li { flex-direction: column; align-items: flex-start; }
  ul li button { margin-top: 6px; }
}

</style>
