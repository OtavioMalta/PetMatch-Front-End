<template>
	<div id="footer" class="flex justify-around p-4 border-t bg-gray-200 fixed bottom-0 left-0 w-full z-50">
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