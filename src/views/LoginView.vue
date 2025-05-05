<template>
  <div class="flex flex-col items-center">
    <div class="flex flex-col pt-20 items-center font-[chewy]">
      <img class="w-36" src="/src/assets/petmatchlogo.png" alt="Logo do PetMatch" />
      <p class="text-6xl">PetMatch</p>
    </div>
    <form class="flex flex-col gap-3 items-center pt-20" @submit="onSubmit">
      <Input class="h-11 w-2xs" type="text" v-model="email" placeholder="Nome de usuário" />
      <Input class="h-11 w-2xs" type="password" v-model="password" placeholder="Senha" />
      <Button class="w-40 h-12" type="submit">
        <LoaderCircle class="animate-spin" v-if="isLoging" />
        <span v-else>
          Entrar
        </span>
      </Button>
    </form>
    <div v-if="errorMessage !== ''" class="pt-3 text-red-500">
      {{ errorMessage }}
    </div>
    <div class="pt-5">
      Não possui uma conta?
      <span class="text-blue-500" @click="() => router.push('/register')">Criar conta</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import Button from "@/components/ui/button/Button.vue";
import Input from "@/components/ui/input/Input.vue";
import type { BasicCredentials } from "@/http/login";
import { AUTHENTICATE, IS_USER_AUTH } from "@/store";
import { LoaderCircle } from "lucide-vue-next";
import { onBeforeMount, ref } from "vue";
import { useRouter } from "vue-router";
import { useStore } from "vuex";

const router = useRouter();
const { dispatch, getters} = useStore();

const isLoging = ref(false);
const errorMessage = ref('')
const email = ref('');
const password = ref('');

const onSubmit = async (event: Event) => {
  event.preventDefault();

  const credentials: BasicCredentials = {
    email: email.value,
    password: password.value
  };

  try {
    isLoging.value = true;
    await dispatch(AUTHENTICATE, credentials);
    isLoging.value = false;
    await router.push("/home");
  } catch (e) { 
    errorMessage.value = `${new String(e).split(':')[1]}`;
    isLoging.value = false;
  }
};

onBeforeMount( async () => {
  if(getters[IS_USER_AUTH]) {
    await router.push('/home')
  }
})
</script>
