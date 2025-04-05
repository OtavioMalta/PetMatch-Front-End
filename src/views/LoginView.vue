<template>
    <div class="flex flex-col items-center">
        <div class="flex flex-col pt-20 items-center font-[chewy]">
            <img class="w-36" src="/src/assets/petmatchlogo.png" alt="Logo do PetMatch">
            <p class="text-6xl">PetMatch</p>
        </div>
        <form class="flex flex-col gap-3 items-center pt-20">
            <Input class="h-11 w-2xs" type="text" placeholder="Nome de usuário" />
            <Input class="h-11 w-2xs" type="password" placeholder="Senha" />
            <Button class="w-40 h-12">Entrar</Button>
        </form>
        <div class="pt-5">
            Não possui uma conta? <span class="text-blue-500" @click="() => redirectToRegister()">Criar conta</span>
        </div>
    </div>
</template>

<script setup lang="ts">
import Button from '@/components/ui/button/Button.vue';
import Input from '@/components/ui/input/Input.vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const redirectToRegister = () => {
    router.push('/register')
}

//TODO: Create method to perform the real authentication in backend
</script>