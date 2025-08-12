<template>
	<HeaderComponent />
	<div class="h-full">
		<h2 class="text-2xl font-bold pl-3 my-3">Cadastrar Pet</h2>

		<div class="h-125 overflow-y-scroll">

			<!-- Basic pet information -->
			<span v-if="currentStep === 1" class="flex flex-col gap-3 items-center">
				<h3 class="font-bold">Informações básicas</h3>
				<span v-if="formErrors.length" class="text-red-600 text-sm w-2xs">
					<ul class="list-disc pl-4">
						<li v-for="(err, i) in formErrors" :key="i">{{ err }}</li>
					</ul>
				</span>
				<Input v-model="pet.name" class="h-11 w-2xs" type="text" placeholder="Nome do Pet" />

				<div class="flex gap-3 w-2xs">
					<select v-model="pet.type.species" class="h-11 w-1/2 border rounded px-3">
						<option disabled value="">Espécie</option>
						<option v-for="opt in speciesOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
					</select>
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
					<Input v-model="ageStartStr" class="h-11 w-1/2" type="number" placeholder="Idade mín. (meses)" />
					<Input v-model="ageEndStr" class="h-11 w-1/2" type="number" placeholder="Idade máx. (meses)" />
				</div>

				<div class="flex gap-3 w-2xs">
					<select v-model="pet.size" class="h-11 w-1/2 border rounded px-3">
						<option disabled value="">Porte</option>
						<option v-for="opt in sizeOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
					</select>
					<Input v-model="weightStr" class="h-11 w-1/2" type="number" placeholder="Peso (kg)" />
				</div>

				<Button class="w-40 h-12" @click.prevent="validateStep1">Próximo</Button>
			</span>

			<!-- Medical and behavior informations -->

			<span v-if="currentStep === 2" class="flex flex-col gap-4 items-center w-full">
				<h3 class="font-bold">Informações médicas e comportamentais</h3>
				<span v-if="formErrors.length" class="text-red-600 text-sm w-2xs">
					<ul class="list-disc pl-4">
						<li v-for="(err, i) in formErrors" :key="i">{{ err }}</li>
					</ul>
				</span>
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

				<div class="flex gap-3 w-2xs">
					<select v-model="pet.info.temperament" class="h-11 w-full border rounded px-3">
						<option disabled value="">Temperamento</option>
						<option v-for="opt in temperamentOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
					</select>
				</div>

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

				<select v-model="pet.info.activityLevel" class="h-11 w-2xs border rounded px-3">
					<option disabled value="">Nível de atividade</option>
					<option v-for="opt in activityLevelOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
				</select>

				<Textarea v-model="pet.info.description" class="w-xs h-32"
					placeholder="Descrição geral (ex: história, personalidade)" />

				<Button class="w-40 h-12 mb-3" @click.prevent="validateStep2">Próximo</Button>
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

				<div class="w-xs">
					<p class="font-medium mb-2">Necessidades/Condições especiais</p>
					<div class="grid grid-cols-1 gap-2 max-h-52 overflow-y-auto pr-1">
						<label v-for="opt in conditionsOptions" :key="opt.value" class="flex items-center gap-2">
							<input type="checkbox" :value="opt.value" v-model="pet.specialNeeds" />
							<span>{{ opt.label }}</span>
						</label>
					</div>
				</div>

				<Button class="w-40 h-12 mb-3" @click.prevent="() => { currentStep = 4; }">
					Próximo
				</Button>
			</span>

			<!-- Fotos e localização -->
			<span v-if="currentStep === 4" class="flex flex-col gap-4 items-center w-full">
				<!-- Upload de fotos -->
				<h3 class="font-bold">Fotos e condições de adoção</h3>
				<span v-if="formErrors.length" class="text-red-600 text-sm w-2xs">
					<ul class="list-disc pl-4">
						<li v-for="(err, i) in formErrors" :key="i">{{ err }}</li>
					</ul>
				</span>
				<div class="flex flex-col items-center space-y-3">
					<label class="text-sm text-gray-600">Fotos do Pet</label>
					<div class="flex flex-wrap gap-3 justify-center w-xs">
						<div v-for="(photo, index) in photoPreviews" :key="index"
							class="w-24 h-24 border rounded overflow-hidden relative">
							<img :src="photo" class="w-full h-full object-cover" />
						</div>
					</div>
					<input type="file" accept="image/*" multiple ref="photoInput" class="hidden" @change="onPhotoChange" />
					<Button class="w-40 h-10" @click.prevent="triggerPhotoInput">Selecionar Fotos</Button>
				</div>

				<Button class="w-40 h-12 bg-green-600 text-white" @click.prevent="handleSubmit">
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
import { ref, onMounted, watch } from 'vue';
import HeaderComponent from '@/components/HeaderComponent.vue';
import type Pet from '@/http/pet';
import Input from '@/components/ui/input/Input.vue';
import Button from '@/components/ui/button/Button.vue';
import NavBarComponent from '@/components/NavBarComponent.vue';
import Textarea from '@/components/ui/textarea/Textarea.vue';
import { useRouter } from 'vue-router';
import { LoaderCircle } from 'lucide-vue-next';
import { createPet, uploadPetPhotos } from '@/http/pet';
import { loadGuardianDefinitiveById } from '@/http/customer';

const router = useRouter();

const isSavingPet = ref(false);
const showSuccessMessage = ref(false);
const currentStep = ref<1 | 2 | 3 | 4>(1);
const speciesOptions = [
  { value: 'DOG', label: 'Cachorro' },
  { value: 'CAT', label: 'Gato' },
  { value: 'BIRD', label: 'Pássaro' },
  { value: 'RABBIT', label: 'Coelho' },
  { value: 'HAMSTER', label: 'Hamster' },
  { value: 'FISH', label: 'Peixe' },
  { value: 'OTHER', label: 'Outro' },
];
const sizeOptions = [
  { value: 'SMALL', label: 'Pequeno' },
  { value: 'MEDIUM', label: 'Médio' },
  { value: 'LARGE', label: 'Grande' },
];
const activityLevelOptions = [
  { value: 'SEDENTARY', label: 'Sedentário' },
  { value: 'LIGHT', label: 'Leve' },
  { value: 'MODERATE', label: 'Moderado' },
  { value: 'HIGH', label: 'Alto' },
  { value: 'HYPERACTIVE', label: 'Hiperativo' },
];
const temperamentOptions = [
  { value: 'FRIENDLY', label: 'Sociável' },
  { value: 'PLAYFUL', label: 'Brincalhão' },
  { value: 'CALM', label: 'Calmo' },
  { value: 'SHY', label: 'Tímido' },
  { value: 'INDEPENDENT', label: 'Independente' },
  { value: 'AFFECTIONATE', label: 'Carinhoso' },
  { value: 'CURIOUS', label: 'Curioso' },
  { value: 'ANXIOUS', label: 'Ansioso' },
  { value: 'AGGRESSIVE', label: 'Agressivo' },
  { value: 'PROTECTIVE', label: 'Protetor' },
  { value: 'HIGH_ENERGY', label: 'Alta energia' },
  { value: 'GENTLE', label: 'Gentil' },
  { value: 'STUBBORN', label: 'Teimoso' },
  { value: 'VOCAL', label: 'Vocal' },
  { value: 'ADAPTABLE', label: 'Adaptável' },
  { value: 'WARY_OF_STRANGERS', label: 'Desconfiado com estranhos' },
  { value: 'GOOD_WITH_KIDS', label: 'Bom com crianças' },
  { value: 'GOOD_WITH_PETS', label: 'Bom com outros pets' },
  { value: 'SKITTISH', label: 'Assustadiço' },
  { value: 'LAZY', label: 'Preguiçoso' },
];

// PetConditionEnum exibido em PT-BR, enviado em EN-US
const conditionsOptions = [
  { value: 'NONE', label: 'Nenhuma' },
  { value: 'BLIND', label: 'Cego(a)' },
  { value: 'MISSING_LEG_FRONT', label: 'Sem pata dianteira' },
  { value: 'MISSING_LEG_REAR', label: 'Sem pata traseira' },
  { value: 'AMPUTEE', label: 'Amputado(a)' },
  { value: 'PARAPLEGIC', label: 'Paraplégico(a)' },
  { value: 'QUADRIPLEGIC', label: 'Tetraplégico(a)' },
  { value: 'WHEELCHAIR_DEPENDENT', label: 'Depende de cadeira de rodas' },
  { value: 'CHRONIC_KIDNEY_DISEASE', label: 'Doença renal crônica' },
  { value: 'KIDNEY_FAILURE', label: 'Insuficiência renal' },
  { value: 'KIDNEY_STONES', label: 'Cálculo renal' },
  { value: 'URINARY_TRACT_INFECTION', label: 'Infecção urinária' },
  { value: 'PROTEINURIA', label: 'Proteinúria' },
  { value: 'HEART_MURMUR', label: 'Sopro no coração' },
  { value: 'CONGESTIVE_HEART_FAILURE', label: 'Insuficiência cardíaca congestiva' },
  { value: 'CARDIOMYOPATHY', label: 'Cardiomiopatia' },
  { value: 'HEARTWORM_DISEASE', label: 'Dirofilariose' },
  { value: 'HYPERTENSION', label: 'Hipertensão' },
  { value: 'ARTHRITIS', label: 'Artrite' },
  { value: 'DIABETES', label: 'Diabetes' },
  { value: 'HYPOTHYROIDISM', label: 'Hipotireoidismo' },
  { value: 'DENTAL_DISEASE', label: 'Doença dental' },
  { value: 'INCONTINENCE', label: 'Incontinência' },
  { value: 'DISABLED', label: 'Deficiência' },
  { value: 'CHRONIC_ILLNESS', label: 'Doença crônica' },
  { value: 'OTHER', label: 'Outra' },
];

const specialNeedsInput = ref("");

const handleSpecialNeeds = () => {
	const parsed = specialNeedsInput.value
		.split('\n')
		.map(line => line.trim())
		.filter(line => line.length > 0);
	pet.value.specialNeeds = parsed;
};


type PetForm = Omit<Pet, 'weight' | 'age'> & { weight: number | null; age: { ageBetweenStart: number | null; ageBetweenEnd: number | null } };

const pet = ref<PetForm>({
	name: "",
	size: "",
	weight: null,
	age: { ageBetweenStart: null, ageBetweenEnd: null },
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
		specialCareInstructions: ""
	},
	specialNeeds: []
});

const photoInput = ref<HTMLInputElement | null>(null);
const selectedFiles = ref<File[]>([]);
const photoPreviews = ref<string[]>([]);
const formErrors = ref<string[]>([]);
const ageStartStr = ref<string>('');
const ageEndStr = ref<string>('');
const weightStr = ref<string>('');

const triggerPhotoInput = () => {
	photoInput.value?.click();
};

const onPhotoChange = (event: Event) => {
	const input = event.target as HTMLInputElement;
	if (!input.files) return;

	const files = Array.from(input.files);
	selectedFiles.value = files;
	photoPreviews.value = [];
	files.forEach(file => {
		const reader = new FileReader();
		reader.onload = () => {
			if (reader.result) {
				photoPreviews.value.push(reader.result as string);
			}
		};
		reader.readAsDataURL(file);
	});
};

const handleConditions = () => {
  // As condições agora são selecionadas via checkboxes de enums em pet.specialNeeds
  // Se o backend também aceitar conditions em info, espelhamos os mesmos enums
  // para manter compatibilidade e evitar strings inválidas
  const selected = Array.isArray(pet.value.specialNeeds) ? pet.value.specialNeeds : [];
  pet.value.info.conditions = selected as unknown as string[];
};

const validateStep1 = () => {
  formErrors.value = [];
  if (!pet.value.name) formErrors.value.push('Informe o nome.');
  if (!pet.value.type.species) formErrors.value.push('Selecione a espécie.');
  if (!pet.value.gender) formErrors.value.push('Selecione o sexo.');
  if (!pet.value.size) formErrors.value.push('Selecione o porte.');
  if (
    pet.value.age.ageBetweenStart !== null &&
    pet.value.age.ageBetweenEnd !== null &&
    pet.value.age.ageBetweenStart > pet.value.age.ageBetweenEnd
  ) {
    formErrors.value.push('Idade mín. não pode ser maior que a máx.');
  }
  if (formErrors.value.length === 0) currentStep.value = 2;
};

const validateStep2 = () => {
  formErrors.value = [];
  if (!pet.value.info.temperament) formErrors.value.push('Selecione o temperamento.');
  if (!pet.value.info.activityLevel) formErrors.value.push('Selecione o nível de atividade.');
  if (formErrors.value.length === 0) currentStep.value = 3;
};

const handleSubmit = async () => {
  handleConditions();
  isSavingPet.value = true;
  formErrors.value = [];
  try {
    // Garante números válidos para envio
    const payload: Pet = {
      ...(pet.value as unknown as Pet),
      weight: Number(pet.value.weight || 0),
      age: {
        ageBetweenStart: Number(pet.value.age.ageBetweenStart || 0),
        ageBetweenEnd: Number(pet.value.age.ageBetweenEnd || 0),
      },
    };
    // Busca o email do usuário no backend e inclui no guardianTemporary.customer
    const uid = pet.value.info.guardianTemporary?.id || getUserId();
    if (uid) {
      try {
        const customer = await loadGuardianDefinitiveById(uid);
        const email = customer?.customer?.email;
        if (email) {
          (payload.info as any).guardianTemporary = (payload.info as any).guardianTemporary || { id: uid };
          (payload.info as any).guardianTemporary.customer = { email };
        }
      } catch (e) {
        // segue sem email; upload pode falhar por permissão
      }
    }

    const created = await createPet(payload);
    if (selectedFiles.value.length > 0) {
      const guardianId = (payload.info as any)?.guardianTemporary?.id || getUserId();
      await uploadPetPhotos((created as any).id, selectedFiles.value, guardianId || undefined);
    }
    isSavingPet.value = false;
    showSuccessMessage.value = true;
    setTimeout(async () => {
      showSuccessMessage.value = false;
      await router.push('/profile');
    }, 1200);
  } catch (e: any) {
    isSavingPet.value = false;
    formErrors.value.push(e?.message || 'Erro ao salvar pet');
  }
};

// Vincula o usuário autenticado como tutor temporário do pet
const getUserId = (): string | null => {
  const stored = localStorage.getItem('userId');
  if (stored) return stored;
  const token = localStorage.getItem('token');
  if (!token) return null;
  try {
    const payloadPart = token.split('.')[1];
    if (!payloadPart) return null;
    const base64 = payloadPart.replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(atob(base64).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));
    const payload = JSON.parse(json);
    const possibleId = payload.sub || payload.id || payload.userId || payload.customerId || null;
    if (possibleId) localStorage.setItem('userId', possibleId);
    return possibleId;
  } catch (e) {
    console.warn('Não foi possível decodificar o token para obter userId', e);
    return null;
  }
}

onMounted(() => {
  const uid = getUserId();
  if (uid) {
    pet.value.info.guardianTemporary.id = uid;
  }
  // Sincroniza strings com valores numéricos
  watch(ageStartStr, (v) => {
    pet.value.age.ageBetweenStart = v === '' ? null : Number(v);
  });
  watch(ageEndStr, (v) => {
    pet.value.age.ageBetweenEnd = v === '' ? null : Number(v);
  });
  watch(weightStr, (v) => {
    pet.value.weight = v === '' ? null : Number(v);
  });
});

</script>