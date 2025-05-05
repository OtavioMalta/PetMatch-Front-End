import "./assets/main.css";

import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import store,{ CLEAR_AUTH, IS_USER_AUTH }  from "@/store";

/*
router.beforeEach((to, from, next) => {
  alert(to.path)
  if (!['/login', '/register'].includes(to.path) && !store.getters[IS_USER_AUTH]) {
    store.commit(CLEAR_AUTH);
    return next({ path: "/login" });
  }

  if (to.path.startsWith("/login") && store.getters[IS_USER_AUTH]) {
    return next({ path: "/home" });
  }
});
*/
const app = createApp(App).use(router).use(store).mount("#app");
