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
    {
      path: "/pet/:petId",
      name: "pet-detail",
      component: () => import('@/views/PetDetailView.vue'),
      props: true
    },
    {
      path: "/edit-pet/:petId",
      name: "edit-pet",
      component: () => import('@/views/EditPetView.vue'),
      props: true
    },
    {
      path: "/match/:matchId",
      name: "match-detail",
      component: () => import('@/views/MatchDetailView.vue'),
      props: true
    },
  ],
});

console.log('Router created with routes:', router.getRoutes().map(r => r.path));

// Guard para proteger rotas autenticadas
router.beforeEach(async (to, from, next) => {
  const token = localStorage.getItem('token');
  const userId = localStorage.getItem('userId');
  const publicRoutes = ['/login', '/register'];
  
  console.log('Router guard - Path:', to.path, 'From:', from.path, 'Token:', token ? 'exists' : 'null', 'UserId:', userId ? 'exists' : 'null');
  console.log('Router guard - localStorage token:', localStorage.getItem('token'));
  
  // Se não há token ou userId, limpa qualquer cache residual e redireciona para login
  if (!token || !userId) {
    // Se não há token mas há dados em cache, limpa o cache
    if (!token && from.path !== '/login' && from.path !== '/register') {
      console.log('Limpando cache residual - sem token/userId');
      // Limpa o cache do usuário se disponível
      try {
        const store = await import('@/store');
        if (store.default && store.default.dispatch) {
          console.log('Despachando limpeza de cache via router guard');
          await store.default.dispatch('user/clearUserCache');
          await store.default.dispatch('pets/clearPetsCache');
          console.log('Cache limpo via router guard');
        }
      } catch (error) {
        console.log('Store não disponível para limpeza de cache:', error);
      }
    }
    
    // Se a rota é pública, permite acesso
    if (publicRoutes.includes(to.path)) {
      console.log('Public route, allowing access');
      next();
      return;
    }
    
    // Se não há token e a rota requer autenticação, redireciona para login
    console.log('No token/userId, redirecting to login');
    next({ path: '/login', replace: true });
    return;
  }
  
  // Se há token e userId, permite acesso
  console.log('Token and userId exist, allowing access');
  next();
});

export default router;
