<template>
  <!-- Overlay de loading -->
  <div v-if="isLoading" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div class="bg-white rounded-lg p-6 flex flex-col items-center gap-4">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      <p class="text-lg font-semibold">Carregando...</p>
      <p class="text-sm text-gray-600">Aguarde um momento</p>
    </div>
  </div>

  <HeaderComponent />
  <div class="flex flex-col min-h-screen pb-20 bg-gray-50">
    <div class="flex flex-col sm:flex-row items-center justify-between px-3 mb-4 bg-white shadow-sm py-3">
      <h2 class="text-xl sm:text-2xl font-bold my-2 sm:my-3 text-center sm:text-left">Cadastrar Pet</h2>
      <div class="flex items-center gap-2 sm:gap-3">
        <Button 
          class="bg-blue-500 hover:bg-blue-600 text-sm sm:text-base px-3 py-2" 
          @click="goBack"
        >
          Voltar
        </Button>
      </div>
    </div>

    <form class="flex flex-col items-center px-4 pb-6 flex-1" @submit.prevent="handleSubmit">
      <!-- Indicador de progresso -->
      <div class="flex items-center justify-center w-full mb-6 overflow-x-auto px-2">
        <div class="flex items-center space-x-1 sm:space-x-2 min-w-max">
          <div v-for="step in 4" :key="step" 
               class="flex items-center"
               :class="step < currentStep ? 'text-green-500' : step === currentStep ? 'text-blue-500' : 'text-gray-400'">
            <div class="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center text-xs sm:text-sm font-semibold"
                 :class="step < currentStep ? 'border-green-500 bg-green-500 text-white' : 
                         step === currentStep ? 'border-blue-500 bg-blue-500 text-white' : 
                         'border-gray-300 bg-gray-100'">
              <span v-if="step < currentStep">✓</span>
              <span v-else>{{ step }}</span>
            </div>
            <span v-if="step < 4" class="w-6 sm:w-12 h-1 mx-1 sm:mx-2"
                  :class="step < currentStep ? 'bg-green-500' : 'bg-gray-300'"></span>
          </div>
        </div>
      </div>

      <!-- Etapa 1 - Informações Básicas -->
      <span v-show="currentStep === 1" class="flex flex-col gap-3 items-center w-full max-w-md">
        <h3 class="text-lg font-semibold mb-2">Informações Básicas</h3>
        
        <span v-if="formErrors.length" class="text-red-600 text-sm w-full max-w-sm text-center">
          <ul class="list-disc pl-4">
            <li v-for="(err, i) in formErrors" :key="i">{{ err }}</li>
          </ul>
        </span>

        <Input 
          v-model="pet.name" 
          class="h-11 w-full max-w-sm" 
          type="text" 
          placeholder="Nome do Pet" 
        />

        <div class="flex gap-3 w-full max-w-sm">
          <Select v-model="pet.type.species" class="w-1/2">
            <SelectTrigger class="h-11">
              <SelectValue placeholder="Espécie" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Espécie</SelectLabel>
                <SelectItem v-for="opt in speciesOptions" :key="opt.value" :value="opt.value">
                  <SelectItemText>{{ opt.label }}</SelectItemText>
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <Input 
            v-model="pet.type.breed" 
            class="h-11 w-1/2" 
            type="text" 
            placeholder="Raça" 
          />
        </div>

        <div class="flex gap-3 w-full max-w-sm">
          <Select v-model="pet.gender" class="w-1/2">
            <SelectTrigger class="h-11">
              <SelectValue placeholder="Sexo" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Sexo</SelectLabel>
                <SelectItem value="MALE"><SelectItemText>Macho</SelectItemText></SelectItem>
                <SelectItem value="FEMALE"><SelectItemText>Fêmea</SelectItemText></SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <Input 
            v-model="pet.color" 
            class="h-11 w-1/2" 
            type="text" 
            placeholder="Cor" 
          />
        </div>

        <div class="flex gap-3 w-full max-w-sm">
          <Input 
            v-model="ageStartStr" 
            class="h-11 w-1/2" 
            type="number" 
            placeholder="Idade mín. (meses)" 
          />
          <Input 
            v-model="ageEndStr" 
            class="h-11 w-1/2" 
            type="number" 
            placeholder="Idade máx. (meses)" 
          />
        </div>

        <div class="flex gap-3 w-full max-w-sm">
          <Select v-model="pet.size" class="w-1/2">
            <SelectTrigger class="h-11">
              <SelectValue placeholder="Porte" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Porte</SelectLabel>
                <SelectItem v-for="opt in sizeOptions" :key="opt.value" :value="opt.value">
                  <SelectItemText>{{ opt.label }}</SelectItemText>
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <Input 
            v-model="weightStr" 
            class="h-11 w-1/2" 
            type="number" 
            placeholder="Peso (kg)" 
          />
        </div>
      </span>

      <!-- Etapa 2 - Informações Médicas e Comportamentais -->
      <span v-show="currentStep === 2" class="flex flex-col gap-3 items-center w-full max-w-md">
        <h3 class="text-lg font-semibold mb-2">Informações Médicas e Comportamentais</h3>
        
        <span v-if="formErrors.length" class="text-red-600 text-sm w-full max-w-sm text-center">
          <ul class="list-disc pl-4">
            <li v-for="(err, i) in formErrors" :key="i">{{ err }}</li>
          </ul>
        </span>

        <div class="flex flex-col gap-2 w-full max-w-sm">
          <CheckboxField
            v-model="pet.info.vaccinated"
            label="Vacinado"
          />
          <CheckboxField
            v-model="pet.info.neuteredSpayed"
            label="Castrado(a)"
          />
        </div>

        <Textarea 
          v-model="pet.info.medicalHistory" 
          class="w-full max-w-sm h-24" 
          placeholder="Histórico médico (opcional)" 
        />

        <Select v-model="pet.info.temperament" class="w-full max-w-sm">
          <SelectTrigger class="h-11">
            <SelectValue placeholder="Temperamento" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Temperamento</SelectLabel>
              <SelectItem v-for="opt in temperamentOptions" :key="opt.value" :value="opt.value">
                <SelectItemText>{{ opt.label }}</SelectItemText>
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>

        <div class="flex flex-col gap-2 w-full max-w-sm">
          <CheckboxField
            v-model="pet.info.goodWithKids"
            label="Bom com crianças"
          />
          <CheckboxField
            v-model="pet.info.goodWithPets"
            label="Bom com outros pets"
          />
        </div>

        <Select v-model="pet.info.activityLevel" class="w-full max-w-sm">
          <SelectTrigger class="h-11">
            <SelectValue placeholder="Nível de atividade" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Nível de Atividade</SelectLabel>
              <SelectItem v-for="opt in activityLevelOptions" :key="opt.value" :value="opt.value">
                <SelectItemText>{{ opt.label }}</SelectItemText>
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>

        <Textarea 
          v-model="pet.info.description" 
          class="w-full max-w-sm h-32"
          placeholder="Descrição geral (ex: história, personalidade)" 
        />
      </span>

      <!-- Etapa 3 - Necessidades do Pet -->
      <span v-show="currentStep === 3" class="flex flex-col gap-3 items-center w-full max-w-md">
        <h3 class="text-lg font-semibold mb-2">Necessidades do Pet</h3>
        
        <div class="flex flex-col gap-2 w-full max-w-sm">
          <CheckboxField
            v-model="pet.needs.specialFood"
            label="Alimentação especial"
          />
          <CheckboxField
            v-model="pet.needs.specialFeedingTime"
            label="Horários fixos de alimentação"
          />
          <CheckboxField
            v-model="pet.needs.needsBackyard"
            label="Precisa de quintal"
          />
          <CheckboxField
            v-model="pet.needs.constantPresence"
            label="Requer presença constante"
          />
          <CheckboxField
            v-model="pet.needs.houseScreened"
            label="Casa telada"
          />
          <CheckboxField
            v-model="pet.needs.needsBeWithOtherAnimals"
            label="Precisa conviver com outros animais"
          />
          <CheckboxField
            v-model="pet.needs.needsBeTheOnlyAnimal"
            label="Deve ser o único animal"
          />
          <CheckboxField
            v-model="pet.needs.hasSpecialCare"
            label="Cuidados especiais"
          />
          <CheckboxField
            v-model="pet.needs.haveIllnesses"
            label="Possui doenças"
          />
          <CheckboxField
            v-model="pet.needs.needsToBeCastrated"
            label="Precisa ser castrado(a)"
          />
          <CheckboxField
            v-model="pet.needs.needsSpecialVeterinaryCare"
            label="Cuidados veterinários especiais"
          />
          <CheckboxField
            v-model="pet.needs.needsWalks"
            label="Precisa de passeios"
          />
          <CheckboxField
            v-model="pet.needs.needsToys"
            label="Precisa de brinquedos"
          />
          <CheckboxField
            v-model="pet.needs.grooming"
            label="Requer tosa/escovação frequente"
          />
        </div>

        <Textarea 
          v-model="pet.needs.specialCareInstructions" 
          class="w-full max-w-sm h-24"
          placeholder="Instruções de cuidados especiais (opcional)" 
        />

        <div class="w-full max-w-sm">
          <p class="font-medium mb-2 text-center">Necessidades/Condições especiais</p>
          <div class="flex flex-col gap-2 max-h-52 overflow-y-auto pr-1">
            <CheckboxField
              v-for="opt in conditionsOptions"
              :key="opt.value"
              :model-value="pet.specialNeeds.includes(opt.value)"
              @update:model-value="(checked) => updateSpecialNeeds(opt.value, checked)"
              :label="opt.label"
            />
          </div>
        </div>
      </span>

      <!-- Etapa 4 - Fotos e Finalização -->
      <span v-show="currentStep === 4" class="flex flex-col gap-3 items-center w-full max-w-md">
        <h3 class="text-lg font-semibold mb-2">Fotos e Finalização</h3>
        
        <span v-if="formErrors.length" class="text-red-600 text-sm w-full max-w-sm text-center">
          <ul class="list-disc pl-4">
            <li v-for="(err, i) in formErrors" :key="i">{{ err }}</li>
          </ul>
        </span>

        <!-- Upload de fotos -->
        <div class="flex flex-col items-center space-y-3 w-full max-w-sm">
          <label class="text-sm text-gray-600">Fotos do Pet</label>
          <div class="flex flex-wrap gap-3 justify-center w-full">
            <div v-for="(photo, index) in photoPreviews" :key="index"
                class="w-24 h-24 border rounded overflow-hidden relative">
              <img :src="photo" class="w-full h-full object-cover" />
              <button 
                type="button"
                @click="removePhoto(index)"
                class="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
              >
                ×
              </button>
            </div>
          </div>
          <input type="file" accept="image/*" multiple ref="photoInput" class="hidden" @change="onPhotoChange" />
          <p class="text-xs text-gray-500 text-center">Máximo de 5 fotos permitidas</p>
          <Button class="w-40 h-10" @click.prevent="triggerPhotoInput">Selecionar Fotos</Button>
        </div>

        <span v-if="showSuccessMessage" class="text-green-500 text-center">
          Pet Cadastrado com sucesso!
        </span>
      </span>

      <!-- Navegação entre etapas -->
      <div class="flex flex-col sm:flex-row gap-3 mt-6 w-full max-w-md mb-8">
        <Button 
          v-if="currentStep > 1" 
          type="button" 
          variant="outline"
          class="w-full sm:w-auto order-2 sm:order-1"
          @click="previousStep"
        >
          Anterior
        </Button>
        
        <Button 
          v-if="currentStep < 4" 
          type="button"
          class="w-full sm:w-auto order-1 sm:order-2"
          @click="nextStep"
        >
          Próximo
        </Button>
        
        <Button 
          v-if="currentStep === 4" 
          type="submit"
          :disabled="isSavingPet"
          class="bg-green-500 hover:bg-green-600 w-full sm:w-auto order-1"
        >
          <LoaderCircle class="animate-spin mr-2" v-if="isSavingPet" />
          <span v-if="isSavingPet">Salvando...</span>
          <span v-else>Finalizar Cadastro</span>
        </Button>
      </div>
    </form>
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
import CheckboxField from '@/components/CheckboxField.vue';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue, SelectItemText } from '@/components/ui/select';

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
	
	// Limita a no máximo 5 fotos
	if (files.length > 5) {
		alert('Você pode selecionar no máximo 5 fotos.');
		// Seleciona apenas as primeiras 5 fotos
		const limitedFiles = files.slice(0, 5);
		selectedFiles.value = limitedFiles;
		photoPreviews.value = [];
		limitedFiles.forEach(file => {
			const reader = new FileReader();
			reader.onload = () => {
				if (reader.result) {
					photoPreviews.value.push(reader.result as string);
				}
			};
			reader.readAsDataURL(file);
		});
	} else {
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
	}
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
	console.log("ID do guardião temporário:", uid);
    if (uid) {
      try {
        const customer = await loadGuardianDefinitiveById(uid as string);
        const email = customer?.customer?.email;
        if (email) {
          (payload.info as any).guardianTemporary = (payload.info as any).guardianTemporary || { id: uid };
          (payload.info as any).guardianTemporary.customer = { email };
        }
      } catch (e) {
        // segue sem email; upload pode falhar por permissão
      }
    }

    const created = await createPet(payload, selectedFiles.value);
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

const getUserId = (): string | null => {
	// Agora o userId é salvo diretamente no localStorage após o login
	return localStorage.getItem('userId');
}

const goBack = () => {
  router.push('/profile');
};

const nextStep = () => {
  if (currentStep.value === 1) {
    validateStep1();
  } else if (currentStep.value === 2) {
    validateStep2();
  } else if (currentStep.value === 3) {
    // Etapa 3 não tem validação obrigatória, pode avançar diretamente
    currentStep.value = 4;
  }
};

const previousStep = () => {
  if (currentStep.value > 1) {
    currentStep.value--;
  }
};

const updateSpecialNeeds = (value: string, checked: any) => {
  if (checked) {
    pet.value.specialNeeds.push(value);
  } else {
    pet.value.specialNeeds = pet.value.specialNeeds.filter(item => item !== value);
  }
};

const removePhoto = (index: number) => {
  photoPreviews.value.splice(index, 1);
  selectedFiles.value.splice(index, 1);
};

const isLoading = ref(false);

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