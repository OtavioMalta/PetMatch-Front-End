<template>
	<div id="footer" class="flex justify-around items-center py-2 px-3 border-t bg-gray-200 fixed bottom-0 left-0 right-0 z-50 shadow-lg max-w-none">
        <PawPrint class="h-5 w-5 sm:h-6 sm:w-6 text-primary cursor-pointer hover:scale-110 transition-transform" @click="async () => router.push('/home')" />
        <Search v-if="false && showSearch" class="h-5 w-5 sm:h-6 sm:w-6 text-gray-400 cursor-pointer hover:scale-110 transition-transform" @click="async () => router.push('/search')"/>
		<MessageSquare class="h-5 w-5 sm:h-6 sm:w-6 text-gray-400 cursor-pointer hover:scale-110 transition-transform" @click="async () => router.push('/chats')"/>
		<User class="h-5 w-5 sm:h-6 sm:w-6 text-gray-400 cursor-pointer hover:scale-110 transition-transform" @click="async () => router.push('/profile')"/>
	</div>
</template>

<script setup lang="ts">
import { MessageSquare, PawPrint, Search, User } from 'lucide-vue-next';
import { useRouter } from 'vue-router';

const router = useRouter();
const props = withDefaults(defineProps<{ showSearch?: boolean }>(), { showSearch: true })

</script>