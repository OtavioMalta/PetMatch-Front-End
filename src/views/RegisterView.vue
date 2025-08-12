<template>
  <div class="flex flex-row justify-center items-center pt-3 cursor-pointer" @click="async () => await goHome()">
    <span class="text-6xl font-[chewy]"> PetMatch </span>
    <img class="w-18" src="@/assets/petmatchlogo.png" alt="Logo do PetMatch" />
  </div>
  <form class="flex flex-col items-center pt-10">
    <span class="flex flex-col gap-3 items-center" id="register-step-1" :hidden="currentRegisterStep !== 1">
      <Input class="h-11 w-2xs" type="text" placeholder="Nome" />
      <Input class="h-11 w-2xs" type="email" placeholder="E-mail" />
      <Input class="h-11 w-2xs" type="tel" placeholder="Telefone" />
      <Input class="h-11 w-2xs" type="password" placeholder="Senha" />
      <Input class="h-11 w-2xs" type="password" placeholder="Confirme a senha" />
      <Button class="w-40 h-12" @click.prevent="() => (currentRegisterStep = 2)">
        Próximo
      </Button>
    </span>
    <span id="register-step-2" class="flex flex-col gap-3 items-center" :hidden="currentRegisterStep !== 2">
      <div class="flex flex-col items-center space-y-4">
        <div class="relative w-44 h-44 rounded-full border-2 border-gray-300 overflow-hidden cursor-pointer"
          @click="triggerFileInput" :class="!preview ? 'bg-[url(@/assets/user.png)] bg-cover bg-center' : ''
            ">
          <img v-if="preview" :src="preview" alt="Imagem do perfil" class="w-full h-full object-cover" />

          <div v-if="!preview"
            class="absolute inset-0 flex items-center justify-center text-amber-50 text-4xl bg-black/20">
            +
          </div>
          <input type="file" accept="image/*" ref="fileInput" class="hidden" @change="onFileChange" />
        </div>
        <span class="text-gray-600 text-sm">Foto do Perfil</span>
      </div>
      <Textarea class="w-xs h-44" placeholder="Biografia" />
      <Button @click="async () => await createAccount()" class="w-40 h-12">Criar conta</Button>

    </span>
    <div class="pt-5">
      Já possui uma conta?
      <span class="text-primary" @click="() => router.push('/login')">Entrar</span>
    </div>
  </form>
</template>
<script setup lang="ts">
import Button from "@/components/ui/button/Button.vue";
import Input from "@/components/ui/input/Input.vue";
import { Textarea } from "@/components/ui/textarea";
import { useRouter } from 'vue-router';
import { onBeforeMount, ref } from "vue";
import { IS_USER_AUTH } from "@/store";
import { useStore } from "vuex";

const router = useRouter();
const goHome = async () => {
  const token = localStorage.getItem('token');
  await router.push(token ? '/home' : '/login');
}
const { getters } = useStore();
const currentRegisterStep = ref<1 | 2>(1);

const fileInput = ref<HTMLInputElement | null>(null);
const preview = ref<string | null>(null);

const triggerFileInput = (): void => {
  fileInput.value?.click();
};

const onFileChange = (event: Event): void => {
  const input = event.target as HTMLInputElement;
  if (!input.files || input.files.length === 0) return;

  const file = input.files[0];
  if (!file.type.startsWith("image/")) return;

  const reader = new FileReader();
  reader.onload = () => {
    preview.value = reader.result as string;
  };
  reader.readAsDataURL(file);
};

const createAccount = async () => {
  await router.push('/');
}

onBeforeMount(async () => {
  if (getters[IS_USER_AUTH]) {
    await router.push('/home')
  }
})
</script>
