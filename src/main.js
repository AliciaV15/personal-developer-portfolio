import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { reveal } from './directives/reveal'
import { tilt } from './directives/tilt'

createApp(App).directive('reveal', reveal).directive('tilt', tilt).mount('#app')