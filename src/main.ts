import { createApp } from 'vue'
import App from './App.vue'
import { registerDependencies } from './di/register'
import { router } from './router'
import './assets/styles/main.css'

const app = createApp(App)
registerDependencies(app)
app.use(router)
app.mount('#app')
