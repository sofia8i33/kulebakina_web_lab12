<template>
  <div class="min-h-screen flex flex-col">
    <Myheader />
    <nav class="flex gap-4 p-4 bg-gray-100">
      <router-link to="/" class="hover:underline">Главная</router-link>
      <router-link to="/users" class="hover:underline">Пользователи</router-link>
      <router-link to="/contact" class="hover:underline">Контакты</router-link>
    </nav>
    <main class="flex-1 p-4">
      <router-view />
    </main>
    <Myfooter />
  </div>
</template>

<script setup>
import Myheader from './components/Myheader.vue'
import Myfooter from './components/Myfooter.vue'
</script>

<style>
.router-link-active {
  font-weight: bold;
  color: #2563eb;
}
</style>