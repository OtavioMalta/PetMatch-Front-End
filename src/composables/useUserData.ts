import { computed, onMounted, watch, nextTick } from 'vue';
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
    console.log('🧹 Limpando cache do composable useUserData');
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

  // Função para forçar limpeza completa
  const forceClearCache = () => {
    console.log('💥 Forçando limpeza completa do cache');
    clearUserCache();
    // Força uma atualização dos computed properties
    nextTick(() => {
      console.log('✅ Cache limpo e computed properties atualizadas');
    });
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
  watch(userData, (newData, oldData) => {
    if (newData !== oldData) {
      console.log('📱 Dados do usuário atualizados:', newData);
    }
  });

  // Watch para monitorar mudanças no userId e limpar cache quando necessário
  watch(() => localStorage.getItem('userId'), (newUserId, oldUserId) => {
    console.log('Mudança no userId detectada:', { oldUserId, newUserId });
    
    if (!newUserId && oldUserId) {
      console.log('🚫 userId removido, limpando cache');
      clearUserCache();
    } else if (newUserId && oldUserId && newUserId !== oldUserId) {
      console.log('🔄 userId alterado, limpando cache anterior');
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
    forceClearCache,
    checkAndUpdateIfNeeded
  };
};
