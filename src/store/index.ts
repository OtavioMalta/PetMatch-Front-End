import {
  type BasicCredentials,
  type APICredentials,
  loginWithCredentials,
} from "@/http/login";
import { createStore } from "vuex";
import type { Store } from "vuex/types/index.js";
import { userModule } from "./user";
import { petsModule } from "./pets";

export const AUTHENTICATE = "AUTHENTICATE";
export const STORED_CREDENTIALS = "CREDENTIALS";
export const SET_CREDENTIALS = "SET_CREDENTIALS";
export const IS_USER_AUTH = "IS_USER_AUTH";
export const CLEAR_AUTH = "CLEAR_AUTH";

export interface PetMatchStore {
  credentials?: APICredentials | string | undefined;
}

const createBaseStoreState = (): PetMatchStore => {
  try {
    const token = localStorage.getItem('token');
    console.log('Store initialization - Token:', token ? 'exists' : 'null');
    return {
      credentials: token ?? undefined,
    };
  } catch (error) {
    console.warn('localStorage not available:', error);
    return {
      credentials: undefined,
    };
  }
};

const appStore = createStore({
  state: createBaseStoreState(),
  modules: {
    user: userModule,
    pets: petsModule
  },
  getters: {
    [IS_USER_AUTH]: (state: PetMatchStore): boolean => {  // tipo explícito do state
      return state.credentials != undefined && state.credentials != "";
    },
  },
  mutations: {
  [SET_CREDENTIALS]: (state: PetMatchStore, payload: APICredentials | string | undefined): void => {  // tipar state e payload
      state.credentials = payload;
      if (typeof payload === "string") {
        localStorage.setItem('token', payload);
      }
    },
  },
  actions: {
    [AUTHENTICATE]: async (
      { commit }: { commit: Function },  // tipo explícito do commit
      payload: BasicCredentials
    ) => {
      try {
        const token = await loginWithCredentials(payload);
        commit(SET_CREDENTIALS, token);
      } catch (e) {
        throw e;
      }
    },

    [CLEAR_AUTH]: async ({ commit, dispatch }: { commit: Function; dispatch: Function }): Promise<void> => {
      try {
        console.log('Iniciando limpeza de autenticação...');
        
        // Remove dados do localStorage
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        console.log('Dados do localStorage removidos');
        
        // Limpa o state principal
        commit(SET_CREDENTIALS, undefined);
        console.log('State principal limpo');
        
        // Limpa o cache do usuário
        try {
          await dispatch('user/clearUserCache');
          console.log('Cache do usuário limpo');
        } catch (error) {
          console.warn('Erro ao limpar cache do usuário:', error);
        }

        // Limpa o cache dos pets cadastrados
        try {
          await dispatch('pets/clearPetsCache');
          console.log('Cache de pets limpo');
        } catch (error) {
          console.warn('Erro ao limpar cache de pets:', error);
        }
        
        // Força uma limpeza adicional do cache
        try {
          // Limpeza adicional do cache se necessário
          console.log('Limpeza adicional do cache');
        } catch (error) {
          console.warn('Erro na limpeza adicional:', error);
        }
        
        console.log('Autenticação e cache do usuário limpos com sucesso');
      } catch (error) {
        console.error('Erro durante limpeza de autenticação:', error);
        // Mesmo com erro, tenta limpar o básico
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        commit(SET_CREDENTIALS, undefined);
        throw error;
      }
    },
  },
});

const store: Store<PetMatchStore> = appStore;
export default store;
