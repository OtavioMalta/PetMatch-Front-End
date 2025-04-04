<template>
    <div class="flex flex-col pt-20 items-center font-[chewy]">
        <img class="w-36" src="/src/assets/petmatchlogo.png" alt="PetMatch Logo">
        <p class="text-6xl">PetMatch</p>
    </div>
    <div class="flex flex-col justify-center gap-3">
        <div>
            <input type="text" placeholder="username">
            <input type="password" placeholder="password">
            <button type="button" class="bg-orange-200 w-20 h-10">Login</button>
        </div>
    </div>
</template>
<style scoped>
.logo-text {
    font-family: "Chewy";
    font-size: 40pt;
}
</style>