import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import LoginView from "@/views/LoginView.vue";
import RegisterView from "@/views/RegisterView.vue";
import NotificationsView from "@/views/NotificationsView.vue";
import SearchView from "@/views/SearchView.vue";
import ChatsView from "@/views/ChatsView.vue";
import ProfileView from "@/views/ProfileView.vue";
import RegisterView2 from "@/views/RegisterView2.vue";
import RegisterPetView from "@/views/RegisterPetView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    //non-authenticated routes
    {
      path: "/login",
      name: "login",
      component: LoginView,
    },
    {
      path: "/register",
      name: "register",
      component: RegisterView2,
    },
    // authenticated routes
    {
      path: "/home",
      name: "home",
      component: HomeView,
    },
    {
      path: "/search",
      name: "search",
      component: SearchView,
    },
    {
      path: "/chats",
      name: "chats",
      component: ChatsView,
    },
    {
      path: "/profile",
      name: "profile",
      component: ProfileView,
    },
    {
      path: "/register-pet",
      name: "register-pet",
      component: RegisterPetView,
    },
    {
      path: "/notifications",
      name: "notifications",
      component: NotificationsView,
    },
  ],
});

export default router;
