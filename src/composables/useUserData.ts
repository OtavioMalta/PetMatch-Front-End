import { computed, onMounted, watch } from 'vue';
import { useStore } from 'vuex';

export const useUserData = () => {
  const store = useStore();

  // Computed properties para dados do usuário
  const userData = computed(() => store.getters['user/getUserData']);
  const isLoading = computed(() => store.state.user.isLoading);
  const error = computed(() => store.state.user.error);
  const hasUserData = computed(() => store.getters['user/hasUserData']);
  const isCacheValid = computed(() => store.getters['user/isCacheValid']);

  // Função para carregar dados do usuário
  const loadUserData = async (forceRefresh = false) => {
    try {
      return await store.dispatch('user/loadUserData', forceRefresh);
    } catch (error) {
      console.error('Erro ao carregar dados do usuário:', error);
      throw error;
    }
  };

  // Função para forçar atualização
  const refreshUserData = async () => {
    try {
      return await store.dispatch('user/refreshUserData');
    } catch (error) {
      console.error('Erro ao atualizar dados do usuário:', error);
      throw error;
    }
  };

  // Função para atualizar dados específicos
  const updateUserData = async (updates: any) => {
    try {
      return await store.dispatch('user/updateUserData', updates);
    } catch (error) {
      console.error('Erro ao atualizar dados do usuário:', error);
      throw error;
    }
  };

  // Função para limpar cache
  const clearUserCache = () => {
    store.dispatch('user/clearUserCache');
  };

  // Função para verificar e atualizar se necessário
  const checkAndUpdateIfNeeded = async () => {
    try {
      await store.dispatch('user/checkAndUpdateIfNeeded');
    } catch (error) {
      console.error('Erro ao verificar atualizações:', error);
    }
  };

  // Carrega dados automaticamente no mount
  onMounted(async () => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      console.log('🚫 Nenhum userId encontrado, não carregando dados automaticamente');
      return;
    }

    if (!hasUserData.value) {
      await loadUserData();
    } else if (!isCacheValid.value) {
      // Se o cache expirou, atualiza em background
      checkAndUpdateIfNeeded();
    }
  });

  // Watch para monitorar mudanças nos dados
  watch(userData, (newData) => {
    if (newData) {
      console.log('📱 Dados do usuário atualizados:', newData);
    }
  });

  // Watch para monitorar mudanças no userId e limpar cache quando necessário
  watch(() => localStorage.getItem('userId'), (newUserId, oldUserId) => {
    if (!newUserId && oldUserId) {
      console.log('🚫 userId removido, limpando cache');
      clearUserCache();
    }
  }, { immediate: true });

  return {
    // Dados
    userData,
    isLoading,
    error,
    hasUserData,
    isCacheValid,
    
    // Funções
    loadUserData,
    refreshUserData,
    updateUserData,
    clearUserCache,
    checkAndUpdateIfNeeded
  };
};
