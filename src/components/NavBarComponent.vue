<template>
	<div id="footer" class="flex justify-around items-center py-2 px-3 border-t bg-gray-200 fixed bottom-0 left-0 right-0 z-50 shadow-lg max-w-none">
				<PawPrint :class="[iconBase, isHomeActive ? 'text-primary' : 'text-gray-400']" @click="async () => router.push('/home')" />
				<Search v-if="false && showSearch" :class="[iconBase, isSearchActive ? 'text-primary' : 'text-gray-400']" @click="async () => router.push('/search')"/>
		<List :class="[iconBase, isListActive ? 'text-primary' : 'text-gray-400']" @click="async () => router.push('/chats')"/>
		<User :class="[iconBase, isProfileActive ? 'text-primary' : 'text-gray-400']" @click="async () => router.push('/profile')"/>
	</div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { List, PawPrint, Search, User } from 'lucide-vue-next';
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();
const props = withDefaults(defineProps<{ showSearch?: boolean }>(), { showSearch: true })

// Base classes compartilhadas pelos ícones
const iconBase = 'h-5 w-5 sm:h-6 sm:w-6 cursor-pointer hover:scale-110 transition-transform';

// Abas ativas por rota
const isHomeActive = computed(() => route.path.startsWith('/home'));
const isListActive = computed(() =>
	route.path.startsWith('/chats') ||
	route.path.startsWith('/match') ||
	route.path.startsWith('/pet') ||
	route.path.startsWith('/edit-pet')
);
const isProfileActive = computed(() =>
	route.path.startsWith('/profile') ||
	route.path.startsWith('/edit-profile') ||
	route.path.startsWith('/register-pet')
);
const isSearchActive = computed(() => route.path.startsWith('/search'));

</script>