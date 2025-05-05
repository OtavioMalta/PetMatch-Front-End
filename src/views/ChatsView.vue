<template>
	<HeaderComponent />
	<div class="flex flex-col h-full">
		<h2 class="text-2xl font-bold pl-3 my-3">Mensagens</h2>
		<div class="flex flex-col items-center justify-center text-[28px] text-gray-300 h-125 overflow-y-scroll">
			<MessageSquare :size="80" :stroke-width="3" />
			Not implemented yet
		</div>
	</div>
	<NavBarComponent />
</template>

<script setup lang="ts">
import HeaderComponent from '@/components/HeaderComponent.vue';
import NavBarComponent from '@/components/NavBarComponent.vue';
import { MessageSquare } from 'lucide-vue-next';

</script>