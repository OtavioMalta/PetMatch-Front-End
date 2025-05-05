<template>
	<HeaderComponent />
	<div class="flex flex-col h-">
		<div class="flex flex-row items-center justify-between px-3">
			<h2 class="text-2xl font-bold my-3">Perfil</h2>
			<LogOut class="text-blue-500" @click="async () => logout()" :size="24"/>
		</div>
		<div class="flex flex-col items-center justify-center text-[28px] text-gray-300 h-125 overflow-y-scroll">
			<User :size="80" :stroke-width="3" />
			Not implemented yet
		</div>
	</div>
	<NavBarComponent />
</template>

<script setup lang="ts">
import HeaderComponent from '@/components/HeaderComponent.vue';
import NavBarComponent from '@/components/NavBarComponent.vue';
import { CLEAR_AUTH } from '@/store';
import { LogOut, User } from 'lucide-vue-next';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';

const { commit } = useStore();
const router = useRouter();

const logout = async () => {
	await commit(CLEAR_AUTH);
	await router.push('/login');
}

</script>