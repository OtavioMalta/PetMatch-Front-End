<script setup lang="ts">
import Button from './ui/button/Button.vue';

</script>

<template>
    <div class="flex flex-col pt-20 items-center font-[chewy]">
        <img class="w-36" src="/src/assets/petmatchlogo.png" alt="PetMatch Logo">
        <p class="text-6xl">PetMatch</p>
    </div>
    <div class="flex flex-col justify-center gap-3">
        <form class="flex flex-col items-center pt-20">
            <input type="text" placeholder="username">
            <input type="password" placeholder="password">
            <Button class="w-40 h-12">Entrar</Button>
        </form>
    </div>
</template>
<style scoped>
.logo-text {
    font-family: "Chewy";
    font-size: 40pt;
}
</style>