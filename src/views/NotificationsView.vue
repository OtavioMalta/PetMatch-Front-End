<template>
	<HeaderComponent />
	<div class="flex flex-col h-full">
		<h2 class="text-2xl font-bold pl-3 my-3">Notificações</h2>
		<div class="h-125 overflow-y-scroll">
			<NotificationCard v-for="notification in notifications" 
			 	:uuid="notification.uuid"
				:title="notification.title"
				:content="notification.content" 
				:readed="notification.readed"
			/>
		</div>
	</div>
	<NavBarComponent />
</template>

<script setup lang="ts">
import HeaderComponent from '@/components/HeaderComponent.vue';
import NavBarComponent from '@/components/NavBarComponent.vue';
import NotificationCard from '@/components/notifications/NotificationCard.vue';
import { ref } from 'vue';

const notifications = ref([
	{
		uuid: "000eed3f-beff-4356-ae49-9b19cafd7281",
		title: "Você tem um novo match",
		content: "Você deu match com Nemo II",
		readed: false 
	},
	{
		uuid: "47fe0e52-1a06-42c2-ab0e-a01b73e480e3",
		title: "Você tem um novo match",
		content: "Você deu match com Yorick o Yorkshire",
		readed: false 
	},
	{
		uuid: "c927888a-e67e-4943-abbd-a08ffc65edf5",
		title: "Você tem uma nova mensagem",
		content: undefined,
		readed: false
	},
	{
		uuid: "e3687a2d-1cba-4c7e-b8be-8cb8ea4f4605",
		title: "Você tem uma nova mensagem",
		content: undefined,
		readed: true
	},
	{
		uuid: "e2898b05-6a3b-46b8-bcf4-82d8921c042d",
		title: "Você tem um novo match",
		content: "Você deu match com Pitoco",
		readed: true
	},
	{
		uuid: "8133c816-32da-4a53-8d37-c7b5f0a97e0e",
		title: "Você tem um novo match",
		content: "Você deu match com Torresmo",
		readed: true
	},
	{
		uuid: "22e1502a-957a-40bf-aaee-a871e44cb395",
		title: "Você tem um novo match",
		content: "Você deu match com Flufy",
		readed: true
	},
	{
		uuid: "f2452a0e-23b5-402a-b5e3-c22b1bcc8376",
		title: "Você tem um novo match",
		content: "Você deu match com Manoel Tsè Gomes",
		readed: true
	},
]);
</script>