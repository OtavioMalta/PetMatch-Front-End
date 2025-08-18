import {
  type BasicCredentials,
  type APICredentials,
  loginWithCredentials,
} from "@/http/login";
import { createStore } from "vuex";
import type { Store } from "vuex/types/index.js";
import { userModule } from "./user";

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
    user: userModule
  },
  getters: {
    [IS_USER_AUTH]: (state: PetMatchStore): boolean => {  // tipo explícito do state
      return state.credentials != undefined && state.credentials != "";
    },
  },
  mutations: {
    [SET_CREDENTIALS]: (state: PetMatchStore, payload: APICredentials | string): void => {  // tipar state e payload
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
      localStorage.removeItem('token');
      localStorage.removeItem('userId'); // Remove também o userId
      commit(SET_CREDENTIALS, undefined); // Limpa o state
      
      // Limpa também o cache do usuário
      await dispatch('user/clearUserCache');
      console.log('🔐 Autenticação e cache do usuário limpos');
    },
  },
});

const store: Store<PetMatchStore> = appStore;
export default store;
