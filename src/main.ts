import "./assets/main.css";

import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import store from "@/store";

console.log('🚀 App starting...');
console.log('🔑 Initial token check:', localStorage.getItem('token'));

const app = createApp(App).use(router).use(store).mount("#app");
