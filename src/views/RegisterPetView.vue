<template>
	<HeaderComponent />
	<div class="h-full">
		<h2 class="text-2xl font-bold pl-3 my-3">Cadastrar Pet</h2>

		<div class="h-125 overflow-y-scroll">
			<span v-if="currentStep === 1" class="flex flex-col gap-3 items-center">
				<Input v-model="pet.name" class="h-11 w-2xs" type="text" placeholder="Nome do Pet" />

				<div class="flex gap-3 w-2xs">
					<Input v-model="pet.type.species" class="h-11 w-1/2" type="text" placeholder="Espécie" />
					<Input v-model="pet.type.breed" class="h-11 w-1/2" type="text" placeholder="Raça" />
				</div>

				<div class="flex gap-3 w-2xs">
					<select v-model="pet.gender" class="h-11 w-1/2 border rounded px-3">
						<option disabled value="">Sexo</option>
						<option value="MALE">Macho</option>
						<option value="FEMALE">Fêmea</option>
					</select>
					<Input v-model="pet.color" class="h-11 w-1/2" type="text" placeholder="Cor" />
				</div>

				<div class="flex gap-3 w-2xs">
					<Input v-model.number="pet.age.ageBetweenStart" class="h-11 w-1/2" type="number"
						placeholder="Idade mín. (meses)" />
					<Input v-model.number="pet.age.ageBetweenEnd" class="h-11 w-1/2" type="number"
						placeholder="Idade máx. (meses)" />
				</div>

				<div class="flex gap-3 w-2xs">
					<Input v-model="pet.size" class="h-11 w-1/2" type="text" placeholder="Porte (ex: pequeno)" />
					<Input v-model.number="pet.weight" class="h-11 w-1/2" type="number" placeholder="Peso (kg)" />
				</div>

				<Button class="w-40 h-12" @click.prevent="() => currentStep = 2">Próximo</Button>
			</span>
		</div>
	</div>
	<NavBarComponent />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import HeaderComponent from '@/components/HeaderComponent.vue';
import type PetDTO from '@/http/pet';
import Input from '@/components/ui/input/Input.vue';
import Button from '@/components/ui/button/Button.vue';
import NavBarComponent from '@/components/NavBarComponent.vue';

const currentStep = ref<1 | 2 | 3 | 4>(1);

const pet = ref<PetDTO>({
	name: "",
	size: "",
	weight: 0,
	age: { ageBetweenStart: 0, ageBetweenEnd: 0 },
	color: "",
	gender: "",
	type: { species: "", breed: "" },
	info: {
		vaccinated: false,
		neuteredSpayed: false,
		medicalHistory: "",
		temperament: "",
		goodWithKids: false,
		goodWithPets: false,
		activityLevel: "",
		guardianTemporary: { id: "" },
		description: "",
		photos: [],
		adoptionStatus: "",
		conditions: [],
		city: "",
		neighborhood: ""
	},
	needs: {
		specialFood: false,
		specialFeedingTime: false,
		needsBackyard: false,
		constantPresence: false,
		houseScreened: false,
		needsBeWithOtherAnimals: false,
		needsBeTheOnlyAnimal: false,
		hasSpecialCare: false,
		haveIllnesses: false,
		needsToBeCastrated: false,
		needsSpecialVeterinaryCare: false,
		needsWalks: false,
		needsToys: false,
		grooming: false,
		specialCareInstructions: null
	},
	specialNeeds: []
});
</script>