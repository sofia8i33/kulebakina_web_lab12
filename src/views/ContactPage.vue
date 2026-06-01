<template>
  <div class="p-4 max-w-lg">
    <h1 class="text-3xl font-bold mb-4">Обратная связь</h1>
    <form @submit.prevent="store.submitForm()">
      <!--v-model связывает поля ввода с реактивными свойствами хранилища:
      store.formData.name, store.formData.email, store.formData.message.
      При вводе текста данные мгновенно обновляются в хранилище.-->
      <div class="mb-3">
        <label class="block mb-1 font-medium">Ваше имя</label>                  
        <input type="text" v-model="store.formData.name" required
               class="w-full border p-2 rounded">
      </div>
      <div class="mb-3">
        <label class="block mb-1 font-medium">Email</label>
        <input type="email" v-model="store.formData.email" required
               class="w-full border p-2 rounded">
      </div>
      <div class="mb-3">
        <label class="block mb-1 font-medium">Сообщение</label>
        <textarea v-model="store.formData.message" rows="4" required
                  class="w-full border p-2 rounded"></textarea>
      </div>
      <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        Отправить
      </button>
    </form>
  </div>
</template>

<script setup>
import { useMainStore } from '@/stores/counter'

const store = useMainStore()
</script>