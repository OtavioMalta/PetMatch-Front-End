<template>
	<HeaderComponent />
	<div class="h-full">
		<h2 class="text-2xl font-bold pl-3 my-3">Cadastrar Pet</h2>

		<div class="h-125 overflow-y-scroll">

			<!-- Basic pet information -->
			<span v-if="currentStep === 1" class="flex flex-col gap-3 items-center">
				<h3 class="font-bold">Informações básicas</h3>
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

			<!-- Medical and behavior informations -->

			<span v-if="currentStep === 2" class="flex flex-col gap-4 items-center w-full">
				<h3 class="font-bold">Informações médicas e comportamentais</h3>
				<div class="flex gap-3 w-2xs">
					<label class="flex items-center gap-2">
						<input type="checkbox" v-model="pet.info.vaccinated" />
						Vacinado
					</label>
					<label class="flex items-center gap-2">
						<input type="checkbox" v-model="pet.info.neuteredSpayed" />
						Castrado(a)
					</label>
				</div>

				<Textarea v-model="pet.info.medicalHistory" class="w-xs h-24" placeholder="Histórico médico (opcional)" />

				<Textarea v-model="pet.info.temperament" class="w-xs h-24"
					placeholder="Temperamento (ex: calmo, agitado, sociável...)" />

				<div class="flex gap-3 w-2xs">
					<label class="flex items-center gap-2">
						<input type="checkbox" v-model="pet.info.goodWithKids" />
						Bom com crianças
					</label>
					<label class="flex items-center gap-2">
						<input type="checkbox" v-model="pet.info.goodWithPets" />
						Bom com outros pets
					</label>
				</div>

				<Input v-model="pet.info.activityLevel" class="h-11 w-2xs" type="text"
					placeholder="Nível de atividade (ex: alta, moderada)" />

				<Textarea v-model="pet.info.description" class="w-xs h-32"
					placeholder="Descrição geral (ex: história, personalidade)" />

				<Button class="w-40 h-12 mb-3" @click.prevent="() => currentStep = 3">Próximo</Button>
			</span>

			<!-- Pet needs and special needs -->
			<span v-if="currentStep === 3" class="flex flex-col gap-4 items-center w-full">
				<h3 class="font-bold">Necessidades do Pet</h3>
				<div class="grid grid-cols-2 gap-3 w-xs">
					<label class="flex items-center gap-2">
						<input type="checkbox" v-model="pet.needs.specialFood" />
						Alimentação especial
					</label>
					<label class="flex items-center gap-2">
						<input type="checkbox" v-model="pet.needs.specialFeedingTime" />
						Horários fixos de alimentação
					</label>
					<label class="flex items-center gap-2">
						<input type="checkbox" v-model="pet.needs.needsBackyard" />
						Precisa de quintal
					</label>
					<label class="flex items-center gap-2">
						<input type="checkbox" v-model="pet.needs.constantPresence" />
						Requer presença constante
					</label>
					<label class="flex items-center gap-2">
						<input type="checkbox" v-model="pet.needs.houseScreened" />
						Casa telada
					</label>
					<label class="flex items-center gap-2">
						<input type="checkbox" v-model="pet.needs.needsBeWithOtherAnimals" />
						Precisa conviver com outros animais
					</label>
					<label class="flex items-center gap-2">
						<input type="checkbox" v-model="pet.needs.needsBeTheOnlyAnimal" />
						Deve ser o único animal
					</label>
					<label class="flex items-center gap-2">
						<input type="checkbox" v-model="pet.needs.hasSpecialCare" />
						Cuidados especiais
					</label>
					<label class="flex items-center gap-2">
						<input type="checkbox" v-model="pet.needs.haveIllnesses" />
						Possui doenças
					</label>
					<label class="flex items-center gap-2">
						<input type="checkbox" v-model="pet.needs.needsToBeCastrated" />
						Precisa ser castrado(a)
					</label>
					<label class="flex items-center gap-2">
						<input type="checkbox" v-model="pet.needs.needsSpecialVeterinaryCare" />
						Cuidados veterinários especiais
					</label>
					<label class="flex items-center gap-2">
						<input type="checkbox" v-model="pet.needs.needsWalks" />
						Precisa de passeios
					</label>
					<label class="flex items-center gap-2">
						<input type="checkbox" v-model="pet.needs.needsToys" />
						Precisa de brinquedos
					</label>
					<label class="flex items-center gap-2">
						<input type="checkbox" v-model="pet.needs.grooming" />
						Requer tosa/escovação frequente
					</label>
				</div>

				<Textarea v-model="pet.needs.specialCareInstructions" class="w-xs h-24"
					placeholder="Instruções de cuidados especiais (opcional)" />

				<Textarea v-model="specialNeedsInput" class="w-xs h-20" placeholder="Outras necessidades (uma por linha)" />

				<Button class="w-40 h-12 mb-3" @click.prevent="() => {
					handleSpecialNeeds();
					currentStep = 4;
				}">
					Próximo
				</Button>
			</span>

			<!-- Fotos e localização -->
			<span v-if="currentStep === 4" class="flex flex-col gap-4 items-center w-full">
				<!-- Upload de fotos -->
				<h3 class="font-bold">Fotos e condições de adoção</h3>
				<div class="flex flex-col items-center space-y-3">
					<label class="text-sm text-gray-600">Fotos do Pet</label>
					<div class="flex flex-wrap gap-3 justify-center w-xs">
						<div v-for="(photo, index) in pet.info.photos" :key="index"
							class="w-24 h-24 border rounded overflow-hidden relative">
							<img :src="photo" class="w-full h-full object-cover" />
						</div>
					</div>
					<input type="file" accept="image/*" multiple ref="photoInput" class="hidden" @change="onPhotoChange" />
					<Button class="w-40 h-10" @click.prevent="triggerPhotoInput">Selecionar Fotos</Button>
				</div>

				<Textarea v-model="conditionsInput" class="w-xs h-20" placeholder="Condições de adoção (uma por linha)" />

				<Button class="w-40 h-12 bg-green-600 text-white" @click.prevent="() => {
					handleConditions();
					submitPet();
				}">
					<LoaderCircle class="animate-spin" v-if="isSavingPet" />
					<span v-else>
						Finalizar Cadastro
					</span>
				</Button>
				<span v-if="showSuccessMessage" class="text-green-500">
					Pet Cadastrado com sucesso!
				</span>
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
import Textarea from '@/components/ui/textarea/Textarea.vue';
import { useRouter } from 'vue-router';
import { LoaderCircle } from 'lucide-vue-next';

const router = useRouter();

const isSavingPet = ref(false);
const showSuccessMessage = ref(false);
const currentStep = ref<1 | 2 | 3 | 4>(1);

const specialNeedsInput = ref("");

const handleSpecialNeeds = () => {
	const parsed = specialNeedsInput.value
		.split('\n')
		.map(line => line.trim())
		.filter(line => line.length > 0);
	pet.value.specialNeeds = parsed;
};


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
		adoptionStatus: "PENDING",
		conditions: [],
		city: "The same of the tutor",
		neighborhood: "The same of the tutor"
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
		specialCareInstructions: ""
	},
	specialNeeds: []
});[[]]

const photoInput = ref<HTMLInputElement | null>(null);
const conditionsInput = ref("");

const triggerPhotoInput = () => {
	photoInput.value?.click();
};

const onPhotoChange = (event: Event) => {
	const input = event.target as HTMLInputElement;
	if (!input.files) return;

	const files = Array.from(input.files);
	files.forEach(file => {
		const reader = new FileReader();
		reader.onload = () => {
			if (reader.result) {
				pet.value.info.photos.push(reader.result as string);
			}
		};
		reader.readAsDataURL(file);
	});
};

const handleConditions = () => {
	const parsed = conditionsInput.value
		.split("\n")
		.map(line => line.trim())
		.filter(line => line.length > 0);
	pet.value.info.conditions = parsed;
};

const submitPet = async () => {
	console.log("Pet cadastrado:", pet.value);
	isSavingPet.value = true
	// Aqui você faria a requisição para a API

	setTimeout(() => {
		isSavingPet.value = false
		showSuccessMessage.value = true;
		setTimeout(async () => {
			showSuccessMessage.value = false;
			await router.push('/profile');
		}, 1500);
	}, 1500);


};

</script>