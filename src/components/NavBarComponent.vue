<template>
	<div class="flex justify-around p-4 border-t">
		<PawPrint class="h-6 w-6 text-blue-500" @click="async () => router.push('/home')" />
		<Search class="h-6 w-6 text-gray-400" @click="async () => router.push('/search')"/>
		<MessageSquare class="h-6 w-6 text-gray-400" @click="async () => router.push('/chats')"/>
		<User class="h-6 w-6 text-gray-400" @click="async () => router.push('/profile')"/>
	</div>
</template>

<script setup lang="ts">
import { MessageSquare, PawPrint, Search, User } from 'lucide-vue-next';
import { useRouter } from 'vue-router';

const router = useRouter();

</script>