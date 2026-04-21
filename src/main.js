import { createApp } from 'vue'
import App from './App.vue'
import './assets/main.css'
import router from './router'
import { createHead } from '@vueuse/head'

const head = createHead()

createApp(App)
  .use(router)
  .use(head)
  .mount('#app')