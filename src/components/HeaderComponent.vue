<template>
    <div class="flex justify-between items-center py-2 px-3">
        <div class="flex flex-row items-center">
            <p class="text-3xl font-[chewy]">PetMatch</p>
            <img src="@/assets/petmatchlogo.png" alt="PetMatch" class="h-8" />
        </div>
        <Bell class="h-6 w-6 text-blue-500" @click="async () => await router.push('/notifications')" />
    </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { Bell } from 'lucide-vue-next';

const router = useRouter();

</script>
