import {
  type BasicCredentials,
  type APICredentials,
  loginWithCredentials,
} from "@/http/login";
import { createStore } from "vuex";
import type { Store } from "vuex/types/index.js";

export const AUTHENTICATE = "AUTHENTICATE";
export const STORED_CREDENTIALS = "CREDENTIALS";
export const SET_CREDENTIALS = "SET_CREDENTIALS";
export const IS_USER_AUTH = "IS_USER_AUTH";
export const CLEAR_AUTH = "CLEAR_AUTH";

export interface PetMatchStore {
  credentials?: APICredentials | string | undefined;
}

const createBaseStoreState = (): PetMatchStore => ({
  credentials: localStorage.getItem(STORED_CREDENTIALS) ?? undefined,
});

const appStore = createStore<PetMatchStore>({  // <--- tipar o createStore
  state: createBaseStoreState(),
  getters: {
    [IS_USER_AUTH]: (state: PetMatchStore): boolean => {  // tipo explícito do state
      return state.credentials != undefined && state.credentials != "";
    },
  },
  mutations: {
    [SET_CREDENTIALS]: (state: PetMatchStore, payload: APICredentials | string): void => {  // tipar state e payload
      state.credentials = payload;
      if (typeof payload === "string") {
        localStorage.setItem(STORED_CREDENTIALS, payload);
      }
    },
    [CLEAR_AUTH]: (state: PetMatchStore): void => {  // tipar state
      localStorage.removeItem(STORED_CREDENTIALS);
      delete state.credentials;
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
  },
});

const store: Store<PetMatchStore> = appStore;
export default store;
