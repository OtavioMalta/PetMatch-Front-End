<template>
  <div class="flex flex-col items-center">
    <div class="flex flex-col pt-20 items-center font-[chewy] cursor-pointer" @click="async () => await router.push('/login')">
      <img class="w-36" src="/src/assets/petmatchlogo.png" alt="Logo do PetMatch" />
      <p class="text-6xl">PetMatch</p>
    </div>
    <form class="flex flex-col gap-3 items-center pt-20" @submit="onSubmit">
      <input 
        class="h-11 w-2xs border rounded px-3" 
        type="text" 
        v-model="email" 
        placeholder="Nome de usuário" 
      />
      <input 
        class="h-11 w-2xs border rounded px-3" 
        type="password" 
        v-model="password" 
        placeholder="Senha" 
      />
      <button class="w-40 h-12 bg-primary text-primary-foreground rounded" type="submit">
        <span v-if="!isLoging">Entrar</span>
        <span v-else>Carregando...</span>
      </button>
    </form>
    <div v-if="errorMessage !== ''" class="pt-3 text-red-500">
      {{ errorMessage }}
    </div>
    <div class="pt-5">
      Não possui uma conta?
      <span class="text-primary cursor-pointer" @click="() => router.push('/register')">Criar conta</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onBeforeMount } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
import { loginWithCredentials } from '@/http/login';

const router = useRouter();
const { dispatch } = useStore();
const isLoging = ref(false);
const errorMessage = ref('');
const email = ref('');
const password = ref('');

const onSubmit = async (event: Event) => {
  event.preventDefault();

  const credentials = {
    email: email.value,
    password: password.value
  };

  try {
    isLoging.value = true;
    
    // Limpa qualquer cache residual antes do login
    try {
      console.log('Limpando cache antes do login...');
      await dispatch('user/clearUserCache');
      await dispatch('pets/clearPetsCache');
      console.log('Cache limpo antes do login');
      
      // Aguarda um momento para garantir que a limpeza seja processada
      await new Promise(resolve => setTimeout(resolve, 100));
      console.log('Aguardando processamento da limpeza...');
      
    } catch (error) {
      console.warn('Erro ao limpar cache antes do login:', error);
    }
    
    const token = await loginWithCredentials(credentials);
    localStorage.setItem('token', token);
    isLoging.value = false;
    await router.push("/home");
  } catch (e) { 
    errorMessage.value = `${new String(e).split(':')[1]}`;
    isLoging.value = false;
  }
};

onBeforeMount(async () => {
  const token = localStorage.getItem('token');
  if (token) {
    console.log('Token encontrado, redirecionando para /home');
    await router.push('/home');
  } else {
    console.log('Nenhum token encontrado, permanecendo na página de login');
  }
});
</script>
