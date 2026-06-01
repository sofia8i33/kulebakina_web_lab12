import { defineStore } from 'pinia'

export const useMainStore = defineStore('main', {
  state: () => ({
    users: [],          // ← для страницы Users (GET)
    formData: {         // ← для страницы Contact (POST)
      name: '',
      email: '',
      message: ''
    },
    loading: false      // общий флаг загрузки (используется в GET)
  }),
  actions: {
    // ============================================================
    // 1️⃣ GET-запрос: получение списка пользователей (страница Users)
    // ============================================================
    async fetchUsers() {
      this.loading = true
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        const data = await response.json()
        this.users = data   // массив объектов, каждый содержит поля: id, name, username, email, phone,
      } catch (error) {
        console.error('Ошибка загрузки пользователей:', error)
      } finally {
        this.loading = false
      }
    },

    // ============================================================
    // 2️⃣ POST-запрос: отправка данных формы (страница Contact)
    // ============================================================
    async submitForm() {
      // 1. Формируем объект с данными для отправки
      const payload = {
        name: this.formData.name,
        email: this.formData.email,
        body: this.formData.message,   // поле message из формы становится body
        userId: 1
      }
      try {
        // 2. Отправляем POST-запрос на тестовый API
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
          method: 'POST',  // метод POST
          headers: { 'Content-Type': 'application/json' },  // указываем, что отправляем JSON
          body: JSON.stringify(payload)                    // преобразуем объект в строку JSON
        })

        // 3. Получаем ответ от сервера (имитация созданного поста)
        const result = await response.json()

        // 4. Уведомляем пользователя об успехе (в ответе сервера есть сгенерированный id)
        alert(`Форма отправлена! ID поста: ${result.id}`)

        // 5. Очищаем поля формы
        this.formData = { name: '', email: '', message: '' }
        
      } catch (error) {
        console.error('Ошибка отправки:', error)
        alert('Ошибка отправки. Попробуйте позже.')
      }
    }
  }
})