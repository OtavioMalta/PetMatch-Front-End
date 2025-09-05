<template>
	<HeaderComponent />
	<div class="flex flex-col h-full">
		<h2 class="text-2xl font-bold pl-3 my-3">Pets cadastrados</h2>
		<div class="flex flex-col gap-4 text-base text-foreground h-125 mx-5 overflow-y-auto">
			<div class="mt-6">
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
						<div v-for="pet in pets" :key="pet.id" class="flex items-center gap-3 p-2 rounded-lg bg-gray-100 cursor-pointer hover:bg-gray-200 transition" @click="openPetDetail(pet.id)">
							<img v-if="pet.photo" :src="getImageUrl(pet.photo)" alt="Foto do pet" class="w-12 h-12 rounded-full object-cover" />
							<div>
								<p class="font-semibold">{{ pet.name }}</p>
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
import { computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
import type Pet from '@/http/pet';

const store = useStore();
const router = useRouter();

const pets = computed(() => store.getters['pets/getPets']);
const isLoading = computed(() => store.getters['pets/isLoading']);
const error = computed(() => store.getters['pets/error']);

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

onMounted(() => {
	loadPetsIfNeeded();
});

const openPetDetail = (petId: string) => {
	router.push({ name: 'pet-detail', params: { petId } });
};
</script>