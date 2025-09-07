<template>
    <div class="w-full">
        <!-- Fixed full-width header -->
        <div class="fixed top-0 left-0 right-0 z-50 flex justify-center items-center py-2 px-3 bg-white shadow-sm">
            <div class="flex flex-row items-center cursor-pointer hover:opacity-80 transition-opacity" @click="async () => await goHome()">
                <p class="text-2xl sm:text-3xl font-[chewy]">PetMatch</p>
                <img src="@/assets/petmatchlogo.png" alt="PetMatch" class="h-6 sm:h-8 ml-2" />
            </div>
            <Bell v-if="false && showNotifications" class="ml-auto h-5 w-5 sm:h-6 sm:w-6 text-primary cursor-pointer hover:scale-110 transition-transform" @click="async () => await router.push('/notifications')" />
        </div>
        <!-- Spacer to offset fixed header height -->
        <div aria-hidden="true" class="h-12 w-full"></div>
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
