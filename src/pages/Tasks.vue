<template>
  <div class="tasks">
    <h1>任务管理</h1>

    <div class="input-box">
      <input
        v-model="newTask"
        placeholder="请输入任务"
        @keyup.enter="addTask"
      />
      <button @click="addTask">添加</button>
    </div>

    <ul>
      <li v-for="(task, index) in tasks" :key="index">
        <span :class="{ done: task.done }" @click="toggleTask(index)">
          {{ task.text }}
        </span>
        <button class="del" @click="deleteTask(index)">删除</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";

const newTask = ref("");
const tasks = ref(JSON.parse(localStorage.getItem("tasks") || "[]"));

watch(
  tasks,
  (newVal) => {
    localStorage.setItem("tasks", JSON.stringify(newVal));
  },
  { deep: true }
);

const addTask = () => {
  if (!newTask.value.trim()) return;
  tasks.value.push({ text: newTask.value, done: false });
  newTask.value = "";
};

const toggleTask = (index) => {
  tasks.value[index].done = !tasks.value[index].done;
};

const deleteTask = (index) => {
  tasks.value.splice(index, 1);
};
</script>

<style scoped>
.tasks {
  padding: 24px;
}
.input-box {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
}
ul li {
  margin-bottom: 8px;
  display: flex;
  gap: 10px;
}
.done {
  text-decoration: line-through;
  color: gray;
}
.del {
  background: #ff6565;
  border: none;
  padding: 4px 8px;
  color: #fff;
  cursor: pointer;
}
</style>
