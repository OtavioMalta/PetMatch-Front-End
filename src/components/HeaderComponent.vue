<template>
    <div class="flex justify-between items-center py-2 px-3">
        <div class="flex flex-row items-center cursor-pointer" @click="async () => await goHome()">
            <p class="text-3xl font-[chewy]">PetMatch</p>
            <img src="@/assets/petmatchlogo.png" alt="PetMatch" class="h-8" />
        </div>
        <Bell v-if="false && showNotifications" class="h-6 w-6 text-primary" @click="async () => await router.push('/notifications')" />
    </div>
    
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { Bell } from 'lucide-vue-next';

const router = useRouter();

const goHome = async () => {
  const token = localStorage.getItem('token');
  await router.push(token ? '/home' : '/login');
}

const props = withDefaults(defineProps<{ showNotifications?: boolean }>(), { showNotifications: true })

</script>
