import { createApp } from 'vue'
import App from './App.vue'
import { registerDependencies } from './di/register'
import './assets/styles/main.css'

const app = createApp(App)
registerDependencies(app)
app.mount('#app')
