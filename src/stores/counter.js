import { defineStore } from 'pinia'

export const useMainStore = defineStore('main', {
  state: () => ({
    users: [],
    formData: {
      name: '',
      email: '',
      message: ''
    },
    loading: false
  }),
  actions: {
    async fetchUsers() {
      this.loading = true
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        const data = await response.json()
        this.users = data
      } catch (error) {
        console.error('Ошибка загрузки пользователей:', error)
      } finally {
        this.loading = false
      }
    },
    async submitForm() {
      const payload = {
        name: this.formData.name,
        email: this.formData.email,
        body: this.formData.message,
        userId: 1
      }
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        })
        const result = await response.json()
        alert(`Форма отправлена! ID поста: ${result.id}`)
        this.formData = { name: '', email: '', message: '' }
      } catch (error) {
        console.error('Ошибка отправки:', error)
        alert('Ошибка отправки. Попробуйте позже.')
      }
    }
  }
})