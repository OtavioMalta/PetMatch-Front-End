import { createRouter, createWebHashHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import LoginView from "@/views/LoginView.vue";
import RegisterView from "@/views/RegisterView.vue";
import NotificationsView from "@/views/NotificationsView.vue";
import SearchView from "@/views/SearchView.vue";
import ChatsView from "@/views/ChatsView.vue";
import ProfileView from "@/views/ProfileView.vue";
import RegisterView2 from "@/views/RegisterView2.vue";
import RegisterPetView from "@/views/RegisterPetView.vue";
import EditProfileView from "@/views/EditProfileView.vue";

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    // Rota raiz - sempre redireciona para login se não autenticado
    {
      path: "/",
      redirect: '/login'
    },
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
    {
      path: "/edit-profile",
      name: "edit-profile",
      component: EditProfileView,
    },
  ],
});

console.log('🗺️ Router created with routes:', router.getRoutes().map(r => r.path));

// Guard para proteger rotas autenticadas
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token');
  const publicRoutes = ['/login', '/register'];
  
  console.log('🔒 Router guard - Path:', to.path, 'From:', from.path, 'Token:', token ? 'exists' : 'null');
  console.log('🔒 Router guard - localStorage token:', localStorage.getItem('token'));
  
  // Se a rota é pública, permite acesso
  if (publicRoutes.includes(to.path)) {
    console.log('✅ Public route, allowing access');
    next();
    return;
  }
  
  // Se não há token e a rota requer autenticação, redireciona para login
  if (!token) {
    console.log('❌ No token, redirecting to login');
    // Força o redirecionamento para login
    next({ path: '/login', replace: true });
    return;
  }
  
  // Se há token, permite acesso
  console.log('✅ Token exists, allowing access');
  next();
});

export default router;
