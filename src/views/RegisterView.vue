<template>
    <div class="flex flex-row justify-center items-center">
        <span class=" text-6xl font-[chewy]">
            PetMatch
        </span>
        <img class="w-18" src="@/assets/petmatchlogo.png" alt="Logo do PetMatch">
    </div>
    <form class="flex flex-col gap-3 items-center pt-20">
        <span id="register-step-1" :hidden="currentRegisterStep !== 1">
            <Input class="h-11 w-2xs" type="text" placeholder="Nome" />
            <Input class="h-11 w-2xs" type="email" placeholder="E-mail" />
            <Input class="h-11 w-2xs" type="tel" placeholder="Telefone" />
            <Input class="h-11 w-2xs" type="password" placeholder="Senha" />
            <Input class="h-11 w-2xs" type="password" placeholder="Confirme a senha" />
        </span>
        <span id="register-step-2" :hidden="currentRegisterStep !== 2">
            <input type="text">
            <Textarea class="w-sm h-44" placeholder="Biografia" />
        </span>
        <Button @click.prevent="() => currentRegisterStep = 2" class="w-40 h-12">Próximo</Button>
    </form>
</template>
<script setup lang="ts">
import Button from '@/components/ui/button/Button.vue';
import Input from '@/components/ui/input/Input.vue';
import { Textarea } from '@/components/ui/textarea';
import { ref } from 'vue';

const currentRegisterStep = ref<1 | 2>(1);

</script>