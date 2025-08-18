import { loadGuardianDefinitiveById } from '@/http/customer';

// Duração do cache em milissegundos (5 minutos)
const USER_CACHE_DURATION = 5 * 60 * 1000;

export interface UserData {
  id: string;
  customer?: {
    name: string;
    email: string;
  };
  customerInfo?: {
    address?: {
      street: string;
      number: number;
      neighborhood: string;
      city: string;
      state: string;
      zipCode: string;
    };
    biography?: string;
    phone?: string;
    photo?: string;
  };
  guardianDefinitiveFeatures?: {
    ownsOtherAnimals: boolean;
    hasBackyard: boolean;
    houseScreened: boolean;
    workFromHome: boolean;
    timeWithPet: number;
    hasPurchasingPowerToCastrate: boolean;
    hasPurchasingPowerToVaccinate: boolean;
    hasPurchasingPowerToVeterinaryNeeds: boolean;
    streetAccess: boolean;
  };
  guardianDefinitiveWishes?: {
    size: string;
    temperament: string;
    activityLevel: string;
    acceptsSpecialNeeds: string[];
    petType?: {
      species: string;
      breed: string;
    };
    petAge?: {
      ageBetweenStart: number;
      ageBetweenEnd: number;
      monthOrYear: string;
    };
    apartmentFriendly?: boolean;
    goodWithKidsRequired?: boolean;
    goodWithPetsRequired?: boolean;
    grooming?: boolean;
    indoorOnly?: boolean;
    leashTrainedPreferred?: boolean;
    litterBoxTrainedPreferred?: boolean;
    neuteredOnly?: boolean;
    vaccinatedOnly?: boolean;
  };
}

export interface UserStore {
  userData: UserData | null;
  lastUpdate: number | null;
  isLoading: boolean;
  error: string | null;
}

// Módulo Vuex padrão para Vuex 4
export const userModule = {
  namespaced: true,
  
  state: {
    userData: null as UserData | null,
    lastUpdate: null as number | null,
    isLoading: false,
    error: null as string | null
  },

  getters: {
    // Verifica se o cache ainda é válido
    isCacheValid: (state: any): boolean => {
      if (!state.lastUpdate) return false;
      return (Date.now() - state.lastUpdate) < USER_CACHE_DURATION;
    },

    // Verifica se há dados do usuário
    hasUserData: (state: any): boolean => {
      return state.userData !== null;
    },

    // Retorna dados do usuário se disponível
    getUserData: (state: any): UserData | null => {
      return state.userData;
    }
  },

  mutations: {
    SET_USER_DATA(state: any, userData: UserData) {
      state.userData = userData;
      state.lastUpdate = Date.now();
      state.error = null;
    },

    SET_LOADING(state: any, isLoading: boolean) {
      state.isLoading = isLoading;
    },

    SET_ERROR(state: any, error: string | null) {
      state.error = error;
      state.isLoading = false;
    },

    CLEAR_USER_DATA(state: any) {
      console.log('CLEAR_USER_DATA: Limpando state do usuário');
      console.log('State antes da limpeza:', {
        userData: state.userData ? 'existe' : 'null',
        lastUpdate: state.lastUpdate,
        error: state.error,
        isLoading: state.isLoading
      });
      
      // Limpa todos os campos do state
      state.userData = null;
      state.lastUpdate = null;
      state.error = null;
      state.isLoading = false;
      
      console.log('State após limpeza:', {
        userData: state.userData,
        lastUpdate: state.lastUpdate,
        error: state.error,
        isLoading: state.isLoading
      });
    },

    UPDATE_USER_DATA(state: any, updates: Partial<UserData>) {
      if (state.userData) {
        state.userData = { ...state.userData, ...updates };
        state.lastUpdate = Date.now();
      }
    }
  },

  actions: {
    // Carrega dados do usuário com cache inteligente
    async loadUserData({ commit, state, getters }: { commit: any; state: any; getters: any }, forceRefresh = false) {
      // Se não for forçado e o cache for válido, retorna dados existentes
      if (!forceRefresh && getters.isCacheValid && state.userData) {
        console.log('📱 Usando dados do cache (válido por mais', 
          Math.round((USER_CACHE_DURATION - (Date.now() - state.lastUpdate)) / 1000), 'segundos)');
        return state.userData;
      }

      try {
        commit('SET_LOADING', true);
        commit('SET_ERROR', null);

        const userId = localStorage.getItem('userId');
        if (!userId) {
          throw new Error('ID do usuário não encontrado');
        }

        console.log('Carregando dados do usuário do backend...');
        const userData = await loadGuardianDefinitiveById(userId);
        
        commit('SET_USER_DATA', userData);
        console.log('Dados do usuário carregados e cache atualizado');

        return userData;
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Erro ao carregar dados do usuário';
        commit('SET_ERROR', errorMessage);
        console.error('Erro ao carregar dados do usuário:', error);
        throw error;
      } finally {
        commit('SET_LOADING', false);
      }
    },

    // Força atualização dos dados
    async refreshUserData({ dispatch }: { dispatch: any }) {
      console.log('Forçando atualização dos dados do usuário...');
      return await dispatch('loadUserData', true);
    },

    // Atualiza dados específicos (útil após edições)
    async updateUserData({ commit, dispatch }: { commit: any; dispatch: any }, updates: Partial<UserData>) {
      try {
        // Atualiza o cache local imediatamente
        commit('UPDATE_USER_DATA', updates);
        
        // Opcional: sincroniza com o backend
        // await updateUserInBackend(updates);
        
        console.log('Dados do usuário atualizados localmente');
        return true;
      } catch (error) {
        console.error('Erro ao atualizar dados do usuário:', error);
        throw error;
      }
    },

    // Limpa cache (útil no logout)
    clearUserCache({ commit, state }: { commit: any; state: any }) {
      console.log('clearUserCache: Iniciando limpeza do cache');
      console.log('State antes da limpeza:', {
        userData: state.userData ? 'existe' : 'null',
        lastUpdate: state.lastUpdate,
        error: state.error,
        isLoading: state.isLoading
      });
      
      // Executa a mutation para limpar o state
      commit('CLEAR_USER_DATA');
      
      // Verifica se a limpeza foi bem-sucedida
      console.log('State após limpeza:', {
        userData: state.userData,
        lastUpdate: state.lastUpdate,
        error: state.error,
        isLoading: state.isLoading
      });
      
      // Força uma limpeza adicional se necessário
      if (state.userData !== null || state.lastUpdate !== null || state.error !== null) {
        console.warn('⚠️ Limpeza pode não ter sido completa, forçando...');
        state.userData = null;
        state.lastUpdate = null;
        state.error = null;
        state.isLoading = false;
      }
      
      console.log('Cache do usuário limpo com sucesso');
    },

    // Verifica se precisa atualizar dados
    async checkAndUpdateIfNeeded({ dispatch, getters }: { dispatch: any; getters: any }) {
      if (!getters.isCacheValid) {
        console.log('⏰ Cache expirado, atualizando dados...');
        await dispatch('loadUserData');
      }
    }
  }
};
