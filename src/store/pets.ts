import type Pet from '@/http/pet';

export interface PetsState {
  pets: Pet[];
  isLoading: boolean;
  error: string | null;
  lastFetched: number | null;
  lastUserId: string | null;
}

const CACHE_DURATION = 1000 * 60 * 5; // 5 minutos

export const petsModule = {
  namespaced: true,
  state: {
    pets: [],
    isLoading: false,
    error: null,
    lastFetched: null,
    lastUserId: null,
  },
  getters: {
  getPets(state: PetsState) {
      return state.pets;
    },
  isLoading(state: PetsState) {
      return state.isLoading;
    },
  error(state: PetsState) {
      return state.error;
    },
  isCacheValid(state: PetsState) {
      if (!state.lastFetched) return false;
      const currentUserId = localStorage.getItem('userId');
      // Cache só é válido se ainda for do mesmo usuário e não expirou
      return state.lastUserId === currentUserId && (Date.now() - state.lastFetched < CACHE_DURATION);
    },
  },
  mutations: {
  setPets(state: PetsState, pets: Pet[]) {
      state.pets = pets;
      state.lastFetched = Date.now();
      state.error = null;
      state.lastUserId = localStorage.getItem('userId');
    },
  setLoading(state: PetsState, loading: boolean) {
      state.isLoading = loading;
    },
  setError(state: PetsState, error: string | null) {
      state.error = error;
    },
  clearCache(state: PetsState) {
      state.pets = [];
      state.lastFetched = null;
      state.error = null;
      state.lastUserId = null;
    },
  },
  actions: {
  async loadPets({ commit, state, getters }: { commit: Function; state: PetsState; getters: any }, forceRefresh = false) {
      if (getters.isCacheValid && !forceRefresh) return state.pets;
      const userId = localStorage.getItem('userId');
      const token = localStorage.getItem('token');
      if (!userId || !token) {
        // Sem autenticação, limpa cache e não busca
        commit('clearCache');
        return [] as Pet[];
      }
      commit('setLoading', true);
      try {
        const url = `${import.meta.env.VITE_API_URL || 'https://petmatch-back-end.onrender.com'}/v1/pet/user/${userId}`;
        const response = await fetch(url, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        if (!response.ok) throw new Error('Erro ao buscar pets');
        const data = await response.json();
        commit('setPets', Array.isArray(data) ? data : []);
      } catch (error: any) {
        commit('setError', error.message || 'Erro desconhecido');
      } finally {
        commit('setLoading', false);
      }
    },
  async refreshPets({ dispatch }: { dispatch: Function }) {
      await dispatch('loadPets', true);
    },
  clearPetsCache({ commit }: { commit: Function }) {
      commit('clearCache');
    },
  },
};
