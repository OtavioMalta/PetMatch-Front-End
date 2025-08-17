<template>
  <!-- Overlay de loading -->
  <div v-if="isLoading" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div class="bg-white rounded-lg p-6 flex flex-col items-center gap-4">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      <p class="text-lg font-semibold">Processando cadastro...</p>
      <p class="text-sm text-gray-600">Aguarde um momento</p>
    </div>
  </div>

  <div class="flex flex-row justify-center items-center pt-3 cursor-pointer" @click="async () => await goHome()">
    <span class="text-6xl font-[chewy]"> PetMatch </span>
    <img class="w-18" src="@/assets/petmatchlogo.png" alt="Logo do PetMatch" />
  </div>
  <form class="flex flex-col items-center pt-10" @submit.prevent>
    <!-- Escolha do tipo de usuário -->
    <div class="flex flex-col items-center gap-3 mb-6">
      <h3 class="text-lg font-semibold">Como deseja se cadastrar?</h3>
      <div class="relative w-80 h-10 border rounded-md bg-secondary overflow-hidden select-none">
        <div
          class="absolute inset-y-0 left-0 w-1/2 bg-primary transition-transform duration-300 ease-out"
          :class="{
            'translate-x-0': selectedUserType === 'temporary',
            'translate-x-full': selectedUserType === 'adopter',
            'hidden': !selectedUserType
          }"
        />
        <div class="relative z-10 grid grid-cols-2 h-full">
          <button
            type="button"
            class="text-sm font-medium flex items-center justify-center transition-colors"
            :class="selectedUserType === 'temporary' ? 'text-primary-foreground' : 'text-foreground'"
            @click="selectUserType('temporary')"
          >
            Tutor temporário
          </button>
          <button
            type="button"
            class="text-sm font-medium flex items-center justify-center transition-colors"
            :class="selectedUserType === 'adopter' ? 'text-primary-foreground' : 'text-foreground'"
            @click="selectUserType('adopter')"
          >
            Adotante
          </button>
        </div>
      </div>
      <span v-if="userTypeError" class="text-red-500 text-sm">{{ userTypeError }}</span>
    </div>
    <!-- Etapa 1 -->
    <span v-show="currentRegisterStep === 1" class="flex flex-col gap-3 items-center">
      <Input 
        class="h-11 w-2xs" 
        v-model="form.customer.name" 
        placeholder="Nome completo" 
        :class="{ 'border-red-500': errors.name }"
      />
      <span v-if="hasAttemptedValidation && errors.name" class="text-red-500 text-sm -mt-2">{{ errors.name }}</span>
      
      <Input 
        class="h-11 w-2xs" 
        type="email" 
        v-model="form.customer.email" 
        placeholder="E-mail" 
        :class="{ 
          'border-red-500': hasAttemptedValidation && errors.email,
          'border-green-500': emailValidationState === 'valid',
          'border-blue-500': emailValidationState === 'checking'
        }"
        @input="checkEmailInRealTime"
      />
      <div class="flex items-center gap-2 w-2xs">
        <span v-if="errors.email" class="text-red-500 text-sm">{{ errors.email }}</span>
        <span v-else-if="emailValidationState === 'valid'" class="text-green-500 text-sm">✓ E-mail disponível</span>
        <div v-if="isCheckingEmail" class="flex items-center gap-1 text-blue-500 text-sm">
          <div class="animate-spin rounded-full h-3 w-3 border-b-2 border-blue-500"></div>
          <span>Verificando...</span>
        </div>
      </div>
      
      <Input 
        class="h-11 w-2xs" 
        type="tel" 
        v-model="form.customerInfo.phone" 
        placeholder="Telefone (11) 99999-9999" 
        :class="{ 'border-red-500': hasAttemptedValidation && errors.phone }"
        @input="formatPhone"
        @keypress="allowOnlyNumbers"
      />
      <span v-if="hasAttemptedValidation && errors.phone" class="text-red-500 text-sm -mt-2">{{ errors.phone }}</span>
      
      <Input 
        class="h-11 w-2xs" 
        v-model="form.customerInfo.cpf" 
        placeholder="CPF (000.000.000-00)" 
        :class="{ 
          'border-red-500': hasAttemptedValidation && errors.cpf,
          'border-green-500': cpfValidationState === 'valid',
          'border-blue-500': cpfValidationState === 'checking'
        }"
        @input="checkCpfInRealTime"
        @keypress="allowOnlyNumbers"
        maxlength="14"
      />
      <div class="flex items-center gap-2 w-2xs">
        <span v-if="errors.cpf" class="text-red-500 text-sm">{{ errors.cpf }}</span>
        <span v-else-if="cpfValidationState === 'valid'" class="text-green-500 text-sm">✓ CPF disponível</span>
        <div v-if="isCheckingCpf" class="flex items-center gap-1 text-blue-500 text-sm">
          <div class="animate-spin rounded-full h-3 w-3 border-b-2 border-blue-500"></div>
          <span>Verificando...</span>
        </div>
      </div>
      
      <Input 
        class="h-11 w-2xs" 
        type="password" 
        v-model="form.customer.password" 
        placeholder="Senha (mín. 6 caracteres)" 
        :class="{ 'border-red-500': hasAttemptedValidation && errors.password }"
      />
      <span v-if="hasAttemptedValidation && errors.password" class="text-red-500 text-sm -mt-2">{{ errors.password }}</span>
      
      <Input 
        class="h-11 w-2xs" 
        type="password" 
        v-model="confirmPassword" 
        placeholder="Confirme a senha" 
        :class="{ 'border-red-500': hasAttemptedValidation && errors.confirmPassword }"
      />
      <span v-if="hasAttemptedValidation && errors.confirmPassword" class="text-red-500 text-sm -mt-2">{{ errors.confirmPassword }}</span>
    </span>

    <!-- Etapa 2 -->
    <span v-show="currentRegisterStep === 2" class="flex flex-col gap-3 items-center">
      <Input 
        class="h-11 w-2xs" 
        v-model="form.address.zipCode" 
        placeholder="CEP (00000-000)" 
        :class="{ 'border-red-500': hasAttemptedValidation && errors.zipCode }"
        @input="formatCEP"
        @keypress="allowOnlyNumbers"
        @blur="searchAddressByCEP"
        maxlength="9"
      />
      <span v-if="hasAttemptedValidation && errors.zipCode" class="text-red-500 text-sm -mt-2">{{ errors.zipCode }}</span>
      <span v-if="cepError" class="text-red-500 text-sm -mt-2">{{ cepError }}</span>
      
      <Input 
        class="h-11 w-2xs" 
        v-model="form.address.street" 
        placeholder="Rua" 
        :class="{ 'border-red-500': hasAttemptedValidation && errors.street }"
      />
      <span v-if="hasAttemptedValidation && errors.street" class="text-red-500 text-sm -mt-2">{{ errors.street }}</span>
      
      <Input 
        class="h-11 w-2xs" 
        type="number" 
        :model-value="form.address.number || ''"
        @update:model-value="(value) => form.address.number = value ? Number(value) : null"
        placeholder="Número" 
        :class="{ 'border-red-500': hasAttemptedValidation && errors.number }"
        min="1"
      />
      <span v-if="hasAttemptedValidation && errors.number" class="text-red-500 text-sm -mt-2">{{ errors.number }}</span>
      
      <CheckboxField
        v-model="form.address.isApartment"
        label="É apartamento?"
      />
      <Input
        class="h-11 w-2xs"
        v-model="form.address.apartmentNumber"
        placeholder="Complemento"
      />
      
      <Input 
        class="h-11 w-2xs" 
        v-model="form.address.neighborhood" 
        placeholder="Bairro" 
        :class="{ 'border-red-500': hasAttemptedValidation && errors.neighborhood }"
      />
      <span v-if="hasAttemptedValidation && errors.neighborhood" class="text-red-500 text-sm -mt-2">{{ errors.neighborhood }}</span>
      
      <Input 
        class="h-11 w-2xs" 
        v-model="form.address.city" 
        placeholder="Cidade" 
        :class="{ 'border-red-500': hasAttemptedValidation && errors.city }"
      />
      <span v-if="hasAttemptedValidation && errors.city" class="text-red-500 text-sm -mt-2">{{ errors.city }}</span>
      
      <Select v-model="form.address.state" :class="{ 'border-red-500': hasAttemptedValidation && errors.state }">
        <SelectTrigger class="h-11 w-2xs">
          <SelectValue placeholder="Selecione o Estado" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Estados do Brasil</SelectLabel>
            <SelectItem v-for="state in brazilianStates" :key="state.uf" :value="state.uf">
              <SelectItemText>{{ state.uf }} - {{ state.name }}</SelectItemText>
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <span v-if="hasAttemptedValidation && errors.state" class="text-red-500 text-sm -mt-2">{{ errors.state }}</span>
    </span>

    <!-- Etapa 3 - Foto e Biografia -->
    <span v-show="currentRegisterStep === 3" class="flex flex-col gap-3 items-center">
      <h3 class="text-lg font-semibold mb-2">Foto e Biografia</h3>
      
      <!-- Upload de foto -->
      <div class="flex flex-col items-center space-y-3">
        <label class="text-sm text-gray-600">Foto do Perfil</label>
        <div class="relative w-32 h-32 rounded-full border-2 border-gray-300 overflow-hidden cursor-pointer"
          @click="triggerFileInput" :class="!photoPreview ? 'bg-[url(@/assets/user.png)] bg-cover bg-center' : ''">
          <img v-if="photoPreview" :src="photoPreview" alt="Foto do perfil" class="w-full h-full object-cover" />
          <div v-if="!photoPreview"
            class="absolute inset-0 flex items-center justify-center text-amber-50 text-2xl bg-black/20">
            +
          </div>
          <input type="file" accept="image/*" ref="fileInput" class="hidden" @change="onPhotoChange" />
        </div>
        <span class="text-gray-600 text-sm">Clique para selecionar uma foto</span>
      </div>

      <!-- Biografia -->
      <Textarea 
        class="w-2xs h-32" 
        placeholder="Conte um pouco sobre você (opcional)" 
        v-model="form.customerInfo.biography" 
      />
    </span>

    <!-- Etapa 4 - Preferências de Pet -->
    <span v-show="currentRegisterStep === 4" class="flex flex-col gap-3 items-center">
      <h3 class="text-lg font-semibold mb-2">Preferências de Pet</h3>
      <Select v-model="form.wishes.petType.species">
        <SelectTrigger class="h-11 w-2xs">
          <SelectValue placeholder="Espécie" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Espécie</SelectLabel>
            <SelectItem value="DOG"><SelectItemText>Cão</SelectItemText></SelectItem>
            <SelectItem value="CAT"><SelectItemText>Gato</SelectItemText></SelectItem>
            <SelectItem value="BIRD"><SelectItemText>Ave</SelectItemText></SelectItem>
            <SelectItem value="RABBIT"><SelectItemText>Coelho</SelectItemText></SelectItem>
            <SelectItem value="HAMSTER"><SelectItemText>Hamster</SelectItemText></SelectItem>
            <SelectItem value="FISH"><SelectItemText>Peixe</SelectItemText></SelectItem>
            <SelectItem value="OTHER"><SelectItemText>Outro</SelectItemText></SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <Input 
        class="h-11 w-2xs" 
        v-model="form.wishes.petType.breed" 
        placeholder="Raça (opcional)" 
      />
      <div class="flex flex-col gap-2 w-2xs">
        <Input 
          class="h-11" 
          type="number" 
          :model-value="form.wishes.petAge.ageBetweenStart ?? ''"
          @update:model-value="(v: string | number | undefined) => form.wishes.petAge.ageBetweenStart = v ? Number(v) : null"
          placeholder="Idade mínima (meses)" 
        />
        <Input 
          class="h-11" 
          type="number" 
          :model-value="form.wishes.petAge.ageBetweenEnd ?? ''"
          @update:model-value="(v: string | number | undefined) => form.wishes.petAge.ageBetweenEnd = v ? Number(v) : null"
          placeholder="Idade máxima (meses)" 
        />
      </div>
      <Select v-model="form.wishes.size">
        <SelectTrigger class="h-11 w-2xs">
          <SelectValue placeholder="Tamanho" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Tamanho</SelectLabel>
            <SelectItem value="SMALL"><SelectItemText>Pequeno</SelectItemText></SelectItem>
            <SelectItem value="MEDIUM"><SelectItemText>Médio</SelectItemText></SelectItem>
            <SelectItem value="LARGE"><SelectItemText>Grande</SelectItemText></SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>

      <Select v-model="form.wishes.temperament">
        <SelectTrigger class="h-11 w-2xs">
          <SelectValue placeholder="Temperamento" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Temperamento</SelectLabel>
            <SelectItem value="FRIENDLY"><SelectItemText>Amigável</SelectItemText></SelectItem>
            <SelectItem value="PLAYFUL"><SelectItemText>Brincalhão</SelectItemText></SelectItem>
            <SelectItem value="CALM"><SelectItemText>Calmo</SelectItemText></SelectItem>
            <SelectItem value="SHY"><SelectItemText>Tímido</SelectItemText></SelectItem>
            <SelectItem value="INDEPENDENT"><SelectItemText>Independente</SelectItemText></SelectItem>
            <SelectItem value="AFFECTIONATE"><SelectItemText>Afetuoso</SelectItemText></SelectItem>
            <SelectItem value="CURIOUS"><SelectItemText>Curioso</SelectItemText></SelectItem>
            <SelectItem value="AGGRESSIVE"><SelectItemText>Agressivo</SelectItemText></SelectItem>
            <SelectItem value="PROTECTIVE"><SelectItemText>Protetor</SelectItemText></SelectItem>
            <SelectItem value="HIGH_ENERGY"><SelectItemText>Muita energia</SelectItemText></SelectItem>
            <SelectItem value="GENTLE"><SelectItemText>Gentil</SelectItemText></SelectItem>
            <SelectItem value="VOCAL"><SelectItemText>Comunicativo</SelectItemText></SelectItem>
            <SelectItem value="ADAPTABLE"><SelectItemText>Adaptável</SelectItemText></SelectItem>
            <SelectItem value="SKITTISH"><SelectItemText>Arisco</SelectItemText></SelectItem>
            <SelectItem value="LAZY"><SelectItemText>Preguiçoso</SelectItemText></SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>

      <Select v-model="form.wishes.activityLevel">
        <SelectTrigger class="h-11 w-2xs">
          <SelectValue placeholder="Nível de atividade" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Nível de atividade</SelectLabel>
            <SelectItem value="SEDENTARY"><SelectItemText>Sedentário</SelectItemText></SelectItem>
            <SelectItem value="LIGHT"><SelectItemText>Leve</SelectItemText></SelectItem>
            <SelectItem value="MODERATE"><SelectItemText>Moderado</SelectItemText></SelectItem>
            <SelectItem value="HIGH"><SelectItemText>Alto</SelectItemText></SelectItem>
            <SelectItem value="HYPERACTIVE"><SelectItemText>Hiperativo</SelectItemText></SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <div class="grid grid-cols-2 gap-3 mx-10">
        <CheckboxField v-model="form.wishes.goodWithKidsRequired" label="Bom com crianças" />
        <CheckboxField v-model="form.wishes.goodWithPetsRequired" label="Bom com pets" />
        <CheckboxField v-model="form.wishes.neuteredOnly" label="Somente castrados" />
        <CheckboxField v-model="form.wishes.vaccinatedOnly" label="Somente vacinados" />
        <CheckboxField v-model="form.wishes.grooming" label="Aceita cuidados com higiene" />
        <CheckboxField v-model="form.wishes.leashTrainedPreferred" label="Adestrado na guia" />
        <CheckboxField v-model="form.wishes.apartmentFriendly" label="Apto-friendly" />
        <CheckboxField v-model="form.wishes.litterBoxTrainedPreferred" label="Usa caixa de areia" />
        <CheckboxField v-model="form.wishes.indoorOnly" label="Somente ambiente interno" />
      </div>
      <Textarea 
        class="w-70 h-32" 
        placeholder="Observações adicionais (opcional)" 
        v-model="form.wishes.acceptsSpecialNeeds" 
      />
    </span>

    <!-- Etapa 5 - Sobre Você -->
    <span v-show="currentRegisterStep === 5" class="flex flex-col gap-3 items-center">
      <h3 class="text-lg font-semibold mb-2">Sobre Você</h3>
      <div class="grid grid-cols-2 gap-3 mx-10">
        <CheckboxField v-model="form.features.ownsOtherAnimals" label="Possui outros animais" />
        <CheckboxField v-model="form.features.hasBackyard" label="Possui quintal" />
        <CheckboxField v-model="form.features.houseScreened" label="Casa protegida" />
        <CheckboxField v-model="form.features.workFromHome" label="Trabalha em casa" />
        <CheckboxField v-model="form.features.streetAccess" label="Acesso à rua" />
        <CheckboxField v-model="form.features.hasPurchasingPowerToCastrate" label="Pode castrar" />
        <CheckboxField v-model="form.features.hasPurchasingPowerToVaccinate" label="Pode vacinar" />
        <CheckboxField v-model="form.features.hasPurchasingPowerToVeterinaryNeeds" label="Pode arcar com veterinário" />
      </div>
      <label class="text-sm text-gray-600">Horas disponíveis por dia para o pet</label>
      <Input 
        class="h-11 w-2xs" 
        type="number" 
        :model-value="form.features.timeWithPet ?? ''"
        @update:model-value="(v: string | number | undefined) => form.features.timeWithPet = v ? Number(v) : null"
        placeholder="Horas disponíveis por dia" 
        min="0"
        max="24"
      />
    </span>

    <!-- Navegação -->
    <div class="flex flex-row gap-5 pt-5">
      <Button 
        type="button"
        class="h-12" 
        :hidden="currentRegisterStep === 1" 
        @click="goToPreviousStep()" 
        variant="secondary"
        :disabled="isLoading"
      >
        Anterior
      </Button>
      <Button 
        type="button"
        class="w-40 h-12" 
        @click="handlePrimaryAction()"
        :disabled="isLoading"
      >
        <div v-if="isLoading" class="flex items-center gap-2">
          <div class="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
          <span>Carregando...</span>
        </div>
        <span v-else>
          {{
            (currentRegisterStep === 3 && selectedUserType === 'temporary')
              ? 'Finalizar Cadastro'
              : (currentRegisterStep === 5
                  ? 'Finalizar Cadastro'
                  : 'Próximo')
          }}
        </span>
      </Button>
    </div>



    <div class="py-5">
      Já possui uma conta?
      <span class="text-primary cursor-pointer" @click="() => router.push('/login')">Entrar</span>
    </div>
    
    <!-- Botão de teste temporário -->
    <div class="py-2">
      <Button 
        type="button"
        class="w-40 h-12" 
        @click="testAPI"
        variant="secondary"
        :disabled="isLoading"
      >
        <div v-if="isLoading" class="flex items-center gap-2">
          <div class="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
          <span>Testando...</span>
        </div>
        <span v-else>Testar API</span>
      </Button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, reactive, onBeforeMount } from "vue";
import { useRouter } from "vue-router";
import { useStore } from "vuex";
import { IS_USER_AUTH } from "@/store";
import Button from "@/components/ui/button/Button.vue";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Select, 
  SelectContent, 
  SelectGroup, 
  SelectItem, 
  SelectItemText, 
  SelectLabel, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";

import type { CustomerDTO } from "@/http/customer";
import { registerGuardianDefinitive, buildGuardianDefinitivePayload, testGuardianDefinitiveAPI, checkEmailExists, checkCpfExists } from "@/http/customer";
import CheckboxField from "@/components/CheckboxField.vue";
import { fetchAddressByCEP, validateCEP } from "@/lib/cep";
import { brazilianStates } from "@/lib/states";

const router = useRouter();
const { getters } = useStore();

const goHome = async () => {
  const token = localStorage.getItem('token');
  await router.push(token ? '/home' : '/login');
}

const currentRegisterStep = ref<1 | 2 | 3 | 4 | 5>(1);
const selectedUserType = ref<'temporary' | 'adopter' | null>(null);
const userTypeError = ref('');
const confirmPassword = ref('');
const hasAttemptedValidation = ref(false);
const cepError = ref('');
const photoPreview = ref<string | null>(null);
const fileInput = ref<HTMLInputElement | null>(null);
const isLoading = ref(false);
const isCheckingEmail = ref(false);
const isCheckingCpf = ref(false);

// Estados de validação em tempo real
const emailValidationState = ref<'idle' | 'checking' | 'valid' | 'invalid'>('idle');
const cpfValidationState = ref<'idle' | 'checking' | 'valid' | 'invalid'>('idle');

// Timeouts para debounce
let emailCheckTimeout: number | null = null;
let cpfCheckTimeout: number | null = null;

const errors = reactive({
  name: '',
  email: '',
  phone: '',
  cpf: '',
  password: '',
  confirmPassword: '',
  street: '',
  number: '',
  neighborhood: '',
  city: '',
  state: '',
  zipCode: ''
});

const form = reactive<CustomerDTO>({
  customer: { name: "", email: "", password: "" },
  customerInfo: { cpf: "", phone: "", biography: "", photo: null as string | null },
  address: {
    street: "", number: null, isApartment: false,
    apartmentNumber: "", apartmentBlock: "",
    neighborhood: "", city: "", state: "", zipCode: ""
  },
  wishes: {
    petType: { species: "", breed: "" },
    petAge: { ageBetweenStart: null, ageBetweenEnd: null },
    size: "", temperament: "", activityLevel: "",
    goodWithKidsRequired: false, goodWithPetsRequired: false,
    neuteredOnly: false, vaccinatedOnly: false, grooming: false,
    acceptsSpecialNeeds: "", leashTrainedPreferred: false,
    apartmentFriendly: false, litterBoxTrainedPreferred: false,
    indoorOnly: false
  },
  features: {
    ownsOtherAnimals: false, hasBackyard: false, houseScreened: false,
    workFromHome: false, timeWithPet: null, streetAccess: false,
    hasPurchasingPowerToCastrate: false,
    hasPurchasingPowerToVaccinate: false,
    hasPurchasingPowerToVeterinaryNeeds: false
  }
});

// Funções de formatação
const formatCPF = (event: Event) => {
  let value = (event.target as HTMLInputElement).value.replace(/\D/g, '');
  value = value.replace(/(\d{3})(\d)/, '$1.$2');
  value = value.replace(/(\d{3})(\d)/, '$1.$2');
  value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  form.customerInfo.cpf = value;
};

const formatCEP = (event: Event) => {
  let value = (event.target as HTMLInputElement).value.replace(/\D/g, '');
  value = value.replace(/(\d{5})(\d)/, '$1-$2');
  form.address.zipCode = value;
};

const formatPhone = (event: Event) => {
  let value = (event.target as HTMLInputElement).value.replace(/\D/g, '');
  value = value.replace(/(\d{2})(\d)/, '($1) $2');
  value = value.replace(/(\d{5})(\d)/, '$1-$2');
  form.customerInfo.phone = value;
};

const allowOnlyNumbers = (event: KeyboardEvent) => {
  const key = event.key;
  if (!/\d/.test(key) && key !== 'Backspace' && key !== 'Delete' && key !== 'Tab' && key !== 'ArrowLeft' && key !== 'ArrowRight') {
    event.preventDefault();
  }
};

// Função para verificar email já existe
const checkEmailAvailability = async (email: string) => {
  if (!email || !validateEmail(email)) {
    return;
  }

  isCheckingEmail.value = true;
  try {
    const exists = await checkEmailExists(email);
    
    if (exists) {
      hasAttemptedValidation.value = true;
      errors.email = 'Este e-mail já foi cadastrado';
    } else {
      errors.email = '';
    }
  } catch (error) {
    console.error('Erro ao verificar email:', error);
    // Em caso de erro, não bloqueia o usuário
  } finally {
    isCheckingEmail.value = false;
  }
};

// Função para verificar CPF já existe
const checkCpfAvailability = async (cpf: string) => {
  if (!cpf || !validateCPF(cpf)) {
    return;
  }

  isCheckingCpf.value = true;
  try {
    const exists = await checkCpfExists(cpf);
    
    if (exists) {
      hasAttemptedValidation.value = true;
      errors.cpf = 'Este CPF já foi cadastrado';
    } else {
      errors.cpf = '';
    }
  } catch (error) {
    console.error('Erro ao verificar CPF:', error);
    // Em caso de erro, não bloqueia o usuário
  } finally {
    isCheckingCpf.value = false;
  }
};

const triggerFileInput = (): void => {
  fileInput.value?.click();
};

const onPhotoChange = (event: Event): void => {
  const input = event.target as HTMLInputElement;
  if (!input.files || input.files.length === 0) return;

  const file = input.files[0];
  if (!file.type.startsWith("image/")) return;

  const reader = new FileReader();
  reader.onload = () => {
    const result = reader.result as string;
    photoPreview.value = result;
    
    // Agora salvando a foto como base64 para conversão posterior
    form.customerInfo.photo = result;
    console.log('Foto carregada com sucesso, será convertida para bytes no envio');
  };
  reader.readAsDataURL(file);
};

// Validações
const validateEmail = (email: string): boolean => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
};

const validateCPF = (cpf: string): boolean => {
  const cleanCPF = cpf.replace(/\D/g, '');
  if (cleanCPF.length !== 11) return false;
  
  // Verifica se todos os dígitos são iguais
  if (/^(\d)\1{10}$/.test(cleanCPF)) return false;
  
  // Validação do CPF
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cleanCPF.charAt(i)) * (10 - i);
  }
  let remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cleanCPF.charAt(9))) return false;
  
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cleanCPF.charAt(i)) * (11 - i);
  }
  remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cleanCPF.charAt(10))) return false;
  
  return true;
};

const searchAddressByCEP = async () => {
  const cep = form.address.zipCode;
  if (!validateCEP(cep)) {
    cepError.value = 'CEP inválido';
    return;
  }

  cepError.value = '';

  try {
    const addressData = await fetchAddressByCEP(cep);
    
    if (addressData) {
      form.address.street = addressData.logradouro;
      form.address.neighborhood = addressData.bairro;
      form.address.city = addressData.localidade;
      form.address.state = addressData.uf;
      form.address.zipCode = addressData.cep;
    } else {
      cepError.value = 'CEP não encontrado';
    }
  } catch (error) {
    cepError.value = 'Erro ao buscar CEP';
  }
};

const clearErrors = () => {
  Object.keys(errors).forEach(key => {
    errors[key as keyof typeof errors] = '';
  });
  clearValidationStates();
};

const validateStep = async (): Promise<boolean> => {
  hasAttemptedValidation.value = true;
  
  console.log('🔍 Iniciando validação da etapa:', currentRegisterStep.value);
  
  switch (currentRegisterStep.value) {
    case 1:
      console.log('📝 Validando etapa 1 - Dados básicos');
      
      if (!form.customer.name.trim()) {
        errors.name = 'Nome é obrigatório';
        console.log('❌ Nome inválido');
        return false;
      }
      
      if (!validateEmail(form.customer.email)) {
        errors.email = 'E-mail inválido';
        console.log('❌ Email inválido');
        return false;
      }
      
      // Verificar se email já existe (usando estado de validação)
      if (emailValidationState.value === 'invalid') {
        console.log('❌ Email já existe, validação falhou');
        return false;
      }
      
      // Se ainda não foi verificado, verificar agora
      if (emailValidationState.value === 'idle') {
        console.log('🔍 Verificando email em tempo real...');
        try {
          const exists = await checkEmailExists(form.customer.email);
          if (exists) {
            errors.email = 'Este e-mail já foi cadastrado';
            emailValidationState.value = 'invalid';
            console.log('❌ Email já existe');
            return false;
          } else {
            emailValidationState.value = 'valid';
            errors.email = '';
          }
        } catch (error) {
          console.error('❌ Erro ao verificar email:', error);
          // Em caso de erro, não bloqueia o usuário
        }
      }
      
      if (form.customerInfo.phone.replace(/\D/g, '').length < 10) {
        errors.phone = 'Telefone inválido';
        console.log('❌ Telefone inválido');
        return false;
      }
      
      if (!validateCPF(form.customerInfo.cpf)) {
        errors.cpf = 'CPF inválido';
        console.log('❌ CPF inválido');
        return false;
      }
      
      // Verificar se CPF já existe (usando estado de validação)
      if (cpfValidationState.value === 'invalid') {
        console.log('❌ CPF já existe, validação falhou');
        return false;
      }
      
      // Se ainda não foi verificado, verificar agora
      if (cpfValidationState.value === 'idle') {
        console.log('🔍 Verificando CPF em tempo real...');
        try {
          const exists = await checkCpfExists(form.customerInfo.cpf);
          if (exists) {
            errors.cpf = 'Este CPF já foi cadastrado';
            cpfValidationState.value = 'invalid';
            console.log('❌ CPF já existe');
            return false;
          } else {
            cpfValidationState.value = 'valid';
            errors.cpf = '';
          }
        } catch (error) {
          console.error('❌ Erro ao verificar CPF:', error);
          // Em caso de erro, não bloqueia o usuário
        }
      }
      
      if (form.customer.password.length < 6) {
        errors.password = 'Senha deve ter pelo menos 6 caracteres';
        console.log('❌ Senha inválida');
        return false;
      }
      
      if (form.customer.password !== confirmPassword.value) {
        errors.confirmPassword = 'Senhas não coincidem';
        console.log('❌ Senhas não coincidem');
        return false;
      }
      
      console.log('✅ Etapa 1 validada com sucesso');
      break;
    case 2:
      console.log('📝 Validando etapa 2 - Endereço');
      if (!form.address.street.trim()) {
        errors.street = 'Rua é obrigatória';
        console.log('❌ Rua inválida');
        return false;
      }
      if (!form.address.number || form.address.number <= 0) {
        errors.number = 'Número é obrigatório';
        console.log('❌ Número inválido');
        return false;
      }
      if (!form.address.neighborhood.trim()) {
        errors.neighborhood = 'Bairro é obrigatório';
        console.log('❌ Bairro inválido');
        return false;
      }
      if (!form.address.city.trim()) {
        errors.city = 'Cidade é obrigatória';
        console.log('❌ Cidade inválida');
        return false;
      }
      if (!form.address.state.trim() || form.address.state.length !== 2) {
        errors.state = 'Estado deve ter 2 caracteres (UF)';
        console.log('❌ Estado inválido');
        return false;
      }
      if (!validateCEP(form.address.zipCode)) {
        errors.zipCode = 'CEP inválido';
        console.log('❌ CEP inválido');
        return false;
      }
      console.log('✅ Etapa 2 validada com sucesso');
      break;
    case 3:
      console.log('📝 Validando etapa 3 - Foto e Biografia');
      // Etapa 3 é opcional, sempre válida
      console.log('✅ Etapa 3 validada com sucesso');
      break;
    case 4:
      console.log('📝 Validando etapa 4 - Preferências de Pet');
      // Etapa 4 é opcional, sempre válida
      console.log('✅ Etapa 4 validada com sucesso');
      break;
    case 5:
      console.log('📝 Validando etapa 5 - Sobre Você');
      // Etapa 5 é opcional, sempre válida
      console.log('✅ Etapa 5 validada com sucesso');
      break;
  }
  
  return true;
};

const goToPreviousStep = () => {
  if (currentRegisterStep.value > 1) {
    currentRegisterStep.value--;
  }
};

const goToNextStep = async () => {
  console.log('🚀 goToNextStep chamada');
  
  if (!selectedUserType.value) {
    userTypeError.value = 'Selecione uma opção: Tutor temporário ou Adotante';
    console.log('❌ Tipo de usuário não selecionado');
    return;
  }
  
  userTypeError.value = '';
  console.log('🔍 Chamando validateStep...');
  
  const validationResult = await validateStep();
  console.log('📊 Resultado da validação:', validationResult);
  
  if (!validationResult) {
    console.log('❌ Validação falhou, não avançando');
    return;
  }

  if (currentRegisterStep.value < 5) {
    console.log('✅ Avançando para próxima etapa');
    currentRegisterStep.value++;
  }
};





const registerCustomer = async () => {
  if (!validateStep()) return;
  
  try {
    const data = buildGuardianDefinitivePayload(form);
    console.log("Enviando dados para cadastro:", data);
    
    // Cadastra o usuário na API
    const response = await registerGuardianDefinitive(data);
    console.log("Usuário cadastrado com sucesso:", response);
    
    // Redireciona para a tela de login
    alert("Usuário cadastrado com sucesso! Faça login para continuar.");
    router.push('/login');
  } catch (error) {
    console.error("Erro ao cadastrar usuário:", error);
    alert(`Erro ao cadastrar usuário: ${error instanceof Error ? error.message : 'Erro desconhecido'}`);
  }
};



const submitRegistration = async () => {
    if (!selectedUserType.value) {
      userTypeError.value = 'Selecione uma opção: Tutor temporário ou Adotante';
      return;
    }
    userTypeError.value = '';

    isLoading.value = true;
    try {
      const data = buildGuardianDefinitivePayload(form);
      const response = await registerGuardianDefinitive(data);
      console.log('Cadastro concluído OK:', response);
      alert('Cadastro concluído com sucesso!');
      router.push('/login');
    } catch (error) {
      console.error('Erro ao enviar cadastro:', error);
      alert(`Erro ao enviar cadastro: ${error instanceof Error ? error.message : 'Erro desconhecido'}`);
    } finally {
      isLoading.value = false;
    }
  };

  const handlePrimaryAction = async () => {
    // Se for tutor temporário, finaliza no passo 3 (Foto e Bio)
    if (currentRegisterStep.value === 3 && selectedUserType.value === 'temporary') {
      await submitRegistration();
      return;
    }
    // Se for adotante, finaliza no passo 5; nos demais passos, avança
    if (selectedUserType.value === 'adopter' && currentRegisterStep.value === 5) {
      await submitRegistration();
      return;
    }
    goToNextStep();
  };

const selectUserType = (type: 'temporary' | 'adopter') => {
  selectedUserType.value = type;
};

const testAPI = async () => {
  isLoading.value = true;
  try {
    console.log('Iniciando teste da API...');
    const result = await testGuardianDefinitiveAPI();
    alert('Teste da API bem-sucedido!');
    console.log('Resultado do teste:', result);
  } catch (error) {
    console.error('Erro no teste da API:', error);
    alert(`Erro no teste da API: ${error instanceof Error ? error.message : 'Erro desconhecido'}`);
  } finally {
    isLoading.value = false;
  }
};

// Função para verificar email em tempo real
const checkEmailInRealTime = async (email: string) => {
  if (!email || !validateEmail(email)) {
    emailValidationState.value = 'idle';
    errors.email = '';
    return;
  }

  // Cancelar verificação anterior
  if (emailCheckTimeout) {
    clearTimeout(emailCheckTimeout);
  }

  // Debounce de 500ms
  emailCheckTimeout = setTimeout(async () => {
    try {
      isCheckingEmail.value = true;
      emailValidationState.value = 'checking';
      
      const exists = await checkEmailExists(email);
      
      if (exists) {
        emailValidationState.value = 'invalid';
        errors.email = 'Este e-mail já foi cadastrado';
      } else {
        emailValidationState.value = 'valid';
        errors.email = '';
      }
    } catch (error) {
      console.error('Erro ao verificar email:', error);
      emailValidationState.value = 'idle';
      errors.email = '';
    } finally {
      isCheckingEmail.value = false;
    }
  }, 500);
};

// Função para verificar CPF em tempo real
const checkCpfInRealTime = async (cpf: string) => {
  if (!cpf || !validateCPF(cpf)) {
    cpfValidationState.value = 'idle';
    errors.cpf = '';
    return;
  }

  // Cancelar verificação anterior
  if (cpfCheckTimeout) {
    clearTimeout(cpfCheckTimeout);
  }

  // Debounce de 500ms
  cpfCheckTimeout = setTimeout(async () => {
    try {
      isCheckingCpf.value = true;
      cpfValidationState.value = 'checking';
      
      const exists = await checkCpfExists(cpf);
      
      if (exists) {
        cpfValidationState.value = 'invalid';
        errors.cpf = 'Este CPF já foi cadastrado';
      } else {
        cpfValidationState.value = 'valid';
        errors.cpf = '';
      }
    } catch (error) {
      console.error('Erro ao verificar CPF:', error);
      cpfValidationState.value = 'idle';
      errors.cpf = '';
    } finally {
      isCheckingCpf.value = false;
    }
  }, 500);
};

// Função para limpar estados de validação
const clearValidationStates = () => {
  emailValidationState.value = 'idle';
  cpfValidationState.value = 'idle';
  isCheckingEmail.value = false;
  isCheckingCpf.value = false;
};


onBeforeMount(async () => {
  if (getters[IS_USER_AUTH]) await router.push("/home");
});
</script>

<style scoped>
.w-2xs {
  width: 18rem;
}

.w-xs {
  width: 9rem;
}
</style>
