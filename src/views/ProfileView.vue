<template>
	<HeaderComponent />
	<div class="flex flex-col h-full">
		<div class="flex flex-row items-center justify-between px-3">
			<h2 class="text-2xl font-bold my-3">Perfil</h2>
			<LogOut class="text-blue-500" @click="async () => logout()" :size="24" />
		</div>
		<div class="flex flex-col items-start gap-3 text-[28px] text-gray-300 h-125 mx-5 overflow-y-scroll">
			<div class="flex flex-row items-center mb-5 gap-2">
				<Skeleton class="w-15 h-15 rounded-full"/>
				<Skeleton class="w-64 h-9 rounded-md" />
			</div>
			<Skeleton class="w-full h-9 rounded-md" />
			<Skeleton class="w-full h-9 rounded-md" />
			<Skeleton class="w-full h-9 rounded-md" />
			<Skeleton class="w-full h-9 rounded-md" />
			<Skeleton class="w-full h-9 rounded-md" />
			<Button @click="async () => await router.push('/register-pet')">Cadastrar Pet</Button>
		</div>
	</div>
	<NavBarComponent />
</template>

<script setup lang="ts">
import HeaderComponent from '@/components/HeaderComponent.vue';
import NavBarComponent from '@/components/NavBarComponent.vue';
import Button from '@/components/ui/button/Button.vue';
import Skeleton from '@/components/ui/skeleton/Skeleton.vue';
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