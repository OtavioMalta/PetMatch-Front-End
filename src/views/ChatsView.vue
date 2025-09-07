<template>
	<HeaderComponent />
	<div class="flex flex-col h-full">
		<div class="flex items-center justify-between px-3 my-3">
			<h2 class="text-2xl font-bold">Pets cadastrados</h2>
			<div class="p-2 bg-green-500 rounded-lg cursor-pointer hover:bg-green-600 transition-colors" @click="addPet" title="Adicionar pet">
				<Plus class="h-5 w-5 text-white" />
			</div>
		</div>
		<div class="flex flex-col gap-4 text-base text-foreground h-125 mx-5 overflow-y-auto">
			<div class="mt-6 mb-8">
				<template v-if="isLoading">
					<div class="flex flex-col items-center justify-center py-8">
						<div class="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mb-2"></div>
						<span class="text-sm text-muted-foreground">Carregando pets...</span>
					</div>
				</template>
				<template v-else-if="pets.length === 0">
					<div class="text-sm text-muted-foreground">Nenhum pet cadastrado.</div>
				</template>
				<template v-else>
					<div class="grid grid-cols-1 gap-3">
						<div
							v-for="pet in pets"
							:key="pet.id"
							class="flex items-center gap-3 p-3 rounded-lg bg-primary text-white cursor-pointer hover:brightness-110 transition"
							@click="openPetDetail(pet.id)"
						>
							<img v-if="pet.photo" :src="getImageUrl(pet.photo)" alt="Foto do pet" class="w-12 h-12 rounded-full object-cover ring-2 ring-white/70" />
							<div>
								<p class="font-semibold">{{ pet.name }}</p>
							</div>
						</div>
					</div>
				</template>
			</div>
			<div class="border-t pt-6">
				<h2 class="text-2xl font-bold mb-4">Matchs</h2>
				<template v-if="isLoadingMatch">
					<div class="flex flex-col items-center justify-center py-8">
						<div class="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mb-2"></div>
						<span class="text-sm text-muted-foreground">Carregando matchs...</span>
					</div>
				</template>
				<template v-else-if="matches.length === 0">
					<div class="text-sm text-muted-foreground">Nenhum match encontrado.</div>
				</template>
				<template v-else>
					<div class="grid grid-cols-1 gap-3">
						<div
							v-for="match in sortedMatches"
							:key="match.id"
							class="relative flex items-center gap-3 p-3 rounded-lg bg-primary text-white cursor-pointer hover:brightness-110 transition"
							@click="goToMatchDetail(match.id)"
						>
							<div class="absolute top-2 right-2 text-[11px] sm:text-xs font-semibold px-2 py-0.5 rounded-full select-none bg-white text-primary">
								{{ formatCompatibility(match.compatibility) }}
							</div>
							<img v-if="match.pet.photo" :src="getImageUrl(match.pet.photo)" alt="Foto do pet" class="w-12 h-12 rounded-full object-cover ring-2 ring-white/70" />
							<div>
								<p class="font-semibold">{{ match.pet.name }}</p>
								<p class="text-sm text-white/90">{{ match.pet.bio }}</p>
							</div>
						</div>
					</div>
				</template>
			</div>
		</div>
	</div>
	<NavBarComponent />
</template>

<script setup lang="ts">
import HeaderComponent from '@/components/HeaderComponent.vue';
import NavBarComponent from '@/components/NavBarComponent.vue';
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
import { fetchUserMatches } from '@/http/match';
import type Pet from '@/http/pet';
import type { Match } from '@/http/match';
import { Plus } from 'lucide-vue-next';

const store = useStore();
const router = useRouter();

const pets = computed(() => store.getters['pets/getPets']);
const isLoading = computed(() => store.getters['pets/isLoading']);
const error = computed(() => store.getters['pets/error']);

const matches = ref<Match[]>([]);
const sortedMatches = computed(() => {
	return [...matches.value].sort((a, b) => (b.compatibility ?? 0) - (a.compatibility ?? 0));
});
const isLoadingMatch = ref(true);

const getImageUrl = (img: any) => {
	if (!img) return '';
	if (typeof img === 'string' && !img.startsWith('http') && !img.startsWith('data:')) {
		return 'data:image/jpeg;base64,' + img;
	}
	if (typeof img === 'string' && (img.startsWith('http') || img.startsWith('data:'))) return img;
	return '';
};

const loadPetsIfNeeded = async () => {
	await store.dispatch('pets/loadPets');
};

const loadMatches = async () => {
	isLoadingMatch.value = true;
	const userId = localStorage.getItem('userId');
	if (!userId) {
		matches.value = [];
		isLoadingMatch.value = false;
		return;
	}
	matches.value = await fetchUserMatches(userId);
	isLoadingMatch.value = false;
};

onMounted(() => {
	loadPetsIfNeeded();
	loadMatches();
});

const openPetDetail = (petId: string) => {
	router.push({ name: 'pet-detail', params: { petId } });
};

const goToMatchDetail = (matchId: string) => {
	router.push({ name: 'match-detail', params: { matchId } });
};

const addPet = async () => {
	await router.push('/register-pet');
};

function formatCompatibility(value?: number) {
	if (value == null || Number.isNaN(value)) return '--';
	let v = value;
	if (v <= 1) v = v * 100; // aceita escala 0-1
	v = Math.max(0, Math.min(100, v));
	return String(Math.round(v));
}
</script>