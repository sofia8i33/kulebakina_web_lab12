<template>
  <div class="p-4">
    <h1 class="text-3xl font-bold mb-4">Список пользователей</h1>
    <div v-if="store.loading" class="text-gray-500">Загрузка...</div>
    <ul v-else class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <li v-for="user in store.users" :key="user.id" class="border p-3 rounded shadow">
        <strong>{{ user.name }}</strong><br />
        Email: {{ user.email }}<br />
        Телефон: {{ user.phone }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { useMainStore } from '@/stores/counter'
import { onMounted } from 'vue'

const store = useMainStore()

onMounted(() => {
  store.fetchUsers()
})
</script>