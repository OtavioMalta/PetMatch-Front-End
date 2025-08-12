<template>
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
        :class="{ 'border-red-500': hasAttemptedValidation && errors.email }"
      />
      <span v-if="hasAttemptedValidation && errors.email" class="text-red-500 text-sm -mt-2">{{ errors.email }}</span>
      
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
        :class="{ 'border-red-500': hasAttemptedValidation && errors.cpf }"
        @input="formatCPF"
        @keypress="allowOnlyNumbers"
        maxlength="14"
      />
      <span v-if="hasAttemptedValidation && errors.cpf" class="text-red-500 text-sm -mt-2">{{ errors.cpf }}</span>
      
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
      >
        Anterior
      </Button>
      <Button 
        type="button"
        class="w-40 h-12" 
        @click="handlePrimaryAction()"
      >
        {{
          (currentRegisterStep === 3 && selectedUserType === 'temporary')
            ? 'Finalizar Cadastro'
            : (currentRegisterStep === 5
                ? 'Finalizar Cadastro'
                : 'Próximo')
        }}
      </Button>
    </div>



    <div class="py-5">
      Já possui uma conta?
      <span class="text-primary cursor-pointer" @click="() => router.push('/login')">Entrar</span>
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
import { registerCustomer as registerCustomerAPI, registerGuardianTemporary as registerGuardianTemporaryAPI } from "@/http/customer";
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
    acceptsSpecialNeedsList: [] as string[],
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
    photoPreview.value = reader.result as string;
    form.customerInfo.photo = reader.result as string;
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
};

const validateStep = (): boolean => {
  clearErrors();
  hasAttemptedValidation.value = true;
  
  switch (currentRegisterStep.value) {
    case 1:
      if (!form.customer.name.trim()) {
        errors.name = 'Nome é obrigatório';
        return false;
      }
      if (!validateEmail(form.customer.email)) {
        errors.email = 'E-mail inválido';
        return false;
      }
      if (form.customerInfo.phone.replace(/\D/g, '').length < 10) {
        errors.phone = 'Telefone inválido';
        return false;
      }
      if (!validateCPF(form.customerInfo.cpf)) {
        errors.cpf = 'CPF inválido';
        return false;
      }
      if (form.customer.password.length < 6) {
        errors.password = 'Senha deve ter pelo menos 6 caracteres';
        return false;
      }
      if (form.customer.password !== confirmPassword.value) {
        errors.confirmPassword = 'Senhas não coincidem';
        return false;
      }
      break;
    case 2:
      if (!form.address.street.trim()) {
        errors.street = 'Rua é obrigatória';
        return false;
      }
      if (!form.address.number || form.address.number <= 0) {
        errors.number = 'Número é obrigatório';
        return false;
      }
      if (!form.address.neighborhood.trim()) {
        errors.neighborhood = 'Bairro é obrigatório';
        return false;
      }
      if (!form.address.city.trim()) {
        errors.city = 'Cidade é obrigatória';
        return false;
      }
      if (!form.address.state.trim() || form.address.state.length !== 2) {
        errors.state = 'Estado deve ter 2 caracteres (UF)';
        return false;
      }
      if (!validateCEP(form.address.zipCode)) {
        errors.zipCode = 'CEP inválido';
        return false;
      }
      break;
    case 3:
      // Etapa 3 é opcional, sempre válida
      break;
    case 4:
      // Etapa 4 é opcional, sempre válida
      break;
    case 5:
      // Etapa 5 é opcional, sempre válida
      break;
  }
  
  return true;
};

const goToPreviousStep = () => {
  if (currentRegisterStep.value > 1) {
    currentRegisterStep.value--;
  }
};

const goToNextStep = () => {
  if (!selectedUserType.value) {
    userTypeError.value = 'Selecione uma opção: Tutor temporário ou Adotante';
    return;
  }
  userTypeError.value = '';
  if (!validateStep()) return;

  if (currentRegisterStep.value < 5) {
    currentRegisterStep.value++;
  }
};

const collectCustomerData = (): any => {
  // Função para converter espécie para enum
  const convertSpeciesToEnum = (species: string): string => {
    const speciesLower = species.toLowerCase();
    if (speciesLower.includes('cão') || speciesLower.includes('cachorro') || speciesLower.includes('dog')) {
      return 'DOG';
    } else if (speciesLower.includes('gato') || speciesLower.includes('cat')) {
      return 'CAT';
    } else if (speciesLower.includes('ave') || speciesLower.includes('bird')) {
      return 'BIRD';
    } else if (speciesLower.includes('peixe') || speciesLower.includes('fish')) {
      return 'FISH';
    } else if (speciesLower.includes('roedor') || speciesLower.includes('rodent')) {
      return 'RODENT';
    } else if (speciesLower.includes('réptil') || speciesLower.includes('reptile')) {
      return 'REPTILE';
    }
    return 'DOG'; // padrão
  };

  // Função para converter tamanho para enum
  const convertSizeToEnum = (size: string): string => {
    const sizeLower = size.toLowerCase();
    if (sizeLower.includes('pequeno') || sizeLower.includes('small')) {
      return 'SMALL';
    } else if (sizeLower.includes('médio') || sizeLower.includes('medium')) {
      return 'MEDIUM';
    } else if (sizeLower.includes('grande') || sizeLower.includes('large')) {
      return 'LARGE';
    }
    return 'SMALL'; // padrão
  };

  // Função para converter temperamento para enum
  const convertTemperamentToEnum = (temperament: string): string => {
    const temperamentLower = temperament.toLowerCase();
    if (temperamentLower.includes('amigável') || temperamentLower.includes('friendly')) {
      return 'FRIENDLY';
    } else if (temperamentLower.includes('calmo') || temperamentLower.includes('calm')) {
      return 'CALM';
    } else if (temperamentLower.includes('ativo') || temperamentLower.includes('active')) {
      return 'ACTIVE';
    } else if (temperamentLower.includes('tímido') || temperamentLower.includes('shy')) {
      return 'SHY';
    }
    return 'FRIENDLY'; // padrão
  };

  // Função para converter nível de atividade para enum
  const convertActivityLevelToEnum = (activity: string): string => {
    const activityLower = activity.toLowerCase();
    if (activityLower.includes('sedentário') || activityLower.includes('sedentary')) {
      return 'SEDENTARY';
    } else if (activityLower.includes('moderado') || activityLower.includes('moderate')) {
      return 'MODERATE';
    } else if (activityLower.includes('ativo') || activityLower.includes('active')) {
      return 'ACTIVE';
    }
    return 'SEDENTARY'; // padrão
  };

  // Monta o JSON no novo formato esperado pela API /api/guardian-definitive
  const nowIso = new Date().toISOString();
  const acceptsSpecialNeedsArray = (form.wishes.acceptsSpecialNeeds && form.wishes.acceptsSpecialNeeds.trim().length > 0)
    ? form.wishes.acceptsSpecialNeeds.split(',').map((v) => v.trim()).filter((v) => v.length > 0)
    : ["NONE"];

  const data: any = {
    id: "",
    customerInfo: {
      id: "",
      address: {
        street: form.address.street || "",
        number: form.address.number || 0,
        isApartment: form.address.isApartment || false,
        apartmentNumber: form.address.apartmentNumber || "",
        apartmentBlock: form.address.apartmentBlock || "",
        neighborhood: form.address.neighborhood || "",
        city: form.address.city || "",
        state: form.address.state || "",
        zipCode: form.address.zipCode || ""
      },
      cpf: form.customerInfo.cpf || "",
      phone: form.customerInfo.phone || "",
      photo: form.customerInfo.photo || "",
      biography: form.customerInfo.biography || "",
      customer: {
        name: form.customer.name || "",
        email: form.customer.email || "",
        password: form.customer.password || ""
      }
    },
    guardianDefinitiveFeatures: {
      id: "",
      ownsOtherAnimals: form.features.ownsOtherAnimals || false,
      hasBackyard: form.features.hasBackyard || false,
      houseScreened: form.features.houseScreened || false,
      workFromHome: form.features.workFromHome || false,
      timeWithPet: form.features.timeWithPet || 0,
      streetAccess: form.features.streetAccess || false,
      hasPurchasingPowerToCastrate: form.features.hasPurchasingPowerToCastrate || false,
      hasPurchasingPowerToVaccinate: form.features.hasPurchasingPowerToVaccinate || false,
      hasPurchasingPowerToVeterinaryNeeds: form.features.hasPurchasingPowerToVeterinaryNeeds || false
    },
    guardianDefinitiveWishes: {
      id: "",
      petType: {
        active: true,
        createdAt: nowIso,
        createdBy: "",
        updateAt: nowIso,
        updateBy: "",
        id: "",
        species: convertSpeciesToEnum(form.wishes.petType.species),
        breed: form.wishes.petType.breed || ""
      },
      petAge: {
        ageBetweenStart: form.wishes.petAge.ageBetweenStart || 0,
        ageBetweenEnd: form.wishes.petAge.ageBetweenEnd || 0,
        monthOrYear: "MONTH"
      },
      size: convertSizeToEnum(form.wishes.size),
      temperament: convertTemperamentToEnum(form.wishes.temperament),
      activityLevel: convertActivityLevelToEnum(form.wishes.activityLevel),
      goodWithKidsRequired: form.wishes.goodWithKidsRequired || false,
      goodWithPetsRequired: form.wishes.goodWithPetsRequired || false,
      neuteredOnly: form.wishes.neuteredOnly || false,
      vaccinatedOnly: form.wishes.vaccinatedOnly || false,
      grooming: form.wishes.grooming || false,
      acceptsSpecialNeeds: acceptsSpecialNeedsArray,
      leashTrainedPreferred: form.wishes.leashTrainedPreferred || false,
      apartmentFriendly: form.wishes.apartmentFriendly || false,
      litterBoxTrainedPreferred: form.wishes.litterBoxTrainedPreferred || false,
      indoorOnly: form.wishes.indoorOnly || false
    }
  };
  
  // Log detalhado para debug
  console.log("Dados coletados para envio:", JSON.stringify(data, null, 2));
  
  return data;
};

const collectTemporaryData = (): any => {
  const data: any = {
    id: "",
    customerInfo: {
      id: "",
      address: {
        street: form.address.street || "",
        number: form.address.number || 0,
        isApartment: form.address.isApartment || false,
        apartmentNumber: form.address.apartmentNumber || "",
        apartmentBlock: form.address.apartmentBlock || "",
        neighborhood: form.address.neighborhood || "",
        city: form.address.city || "",
        state: form.address.state || "",
        zipCode: form.address.zipCode || ""
      },
      cpf: form.customerInfo.cpf || "",
      phone: form.customerInfo.phone || "",
      photo: form.customerInfo.photo || "",
      biography: form.customerInfo.biography || "",
      customer: {
        name: form.customer.name || "",
        email: form.customer.email || "",
        password: form.customer.password || ""
      }
    }
  };
  console.log("Dados coletados (temporário):", JSON.stringify(data, null, 2));
  return data;
};

const registerCustomer = async () => {
  if (!validateStep()) return;
  
  try {
    const data = collectCustomerData();
    console.log("Enviando dados para cadastro:", data);
    
    // Cadastra o usuário na API
    const response = await registerCustomerAPI(data);
    console.log("Usuário cadastrado com sucesso:", response);
    
    // Redireciona para a tela de login
    alert("Usuário cadastrado com sucesso! Faça login para continuar.");
    router.push('/login');
  } catch (error) {
    console.error("Erro ao cadastrar usuário:", error);
    alert(`Erro ao cadastrar usuário: ${error instanceof Error ? error.message : 'Erro desconhecido'}`);
  }
};

const buildCreateCustomerPayload = (): any => {
  const nowIso = new Date().toISOString();
  const acceptsArray = ["NONE"]; 

  const topAddress = {
    street: form.address.street || "",
    number: form.address.number || 0,
    isApartment: form.address.isApartment || false,
    apartmentNumber: form.address.apartmentNumber || "",
    apartmentBlock: form.address.apartmentBlock || "",
    neighborhood: form.address.neighborhood || "",
    city: form.address.city || "",
    state: form.address.state || "",
    zipCode: form.address.zipCode || "",
  };

  return {
    customer: {
      name: form.customer.name || "",
      email: form.customer.email || "",
      password: form.customer.password || "",
    },
    customerInfo: {
      id: "",
      address: { ...topAddress },
      cpf: form.customerInfo.cpf || "",
      phone: form.customerInfo.phone || "",
      photo: form.customerInfo.photo || "",
      biography: form.customerInfo.biography || "",
      customer: {
        name: form.customer.name || "",
        email: form.customer.email || "",
        password: form.customer.password || "",
      },
    },
    address: { ...topAddress },
    wishes: {
      id: "",
      petType: {
        active: true,
        createdAt: nowIso,
        createdBy: "",
        updateAt: nowIso,
        updateBy: "",
        id: "",
        species: (form.wishes.petType.species || "DOG").toString().toUpperCase(),
        breed: form.wishes.petType.breed || "",
      },
      petAge: {
        ageBetweenStart: form.wishes.petAge.ageBetweenStart || 0,
        ageBetweenEnd: form.wishes.petAge.ageBetweenEnd || 0,
        monthOrYear: "MONTH",
      },
      size: (form.wishes.size || "SMALL").toString().toUpperCase(),
      temperament: (form.wishes.temperament || "FRIENDLY").toString().toUpperCase(),
      activityLevel: (form.wishes.activityLevel || "SEDENTARY").toString().toUpperCase(),
      goodWithKidsRequired: form.wishes.goodWithKidsRequired || false,
      goodWithPetsRequired: form.wishes.goodWithPetsRequired || false,
      neuteredOnly: form.wishes.neuteredOnly || false,
      vaccinatedOnly: form.wishes.vaccinatedOnly || false,
      grooming: form.wishes.grooming || false,
      acceptsSpecialNeeds: acceptsArray,
      leashTrainedPreferred: form.wishes.leashTrainedPreferred || false,
      apartmentFriendly: form.wishes.apartmentFriendly || false,
      litterBoxTrainedPreferred: form.wishes.litterBoxTrainedPreferred || false,
      indoorOnly: form.wishes.indoorOnly || false,
    },
    features: {
      id: "",
      ownsOtherAnimals: form.features.ownsOtherAnimals || false,
      hasBackyard: form.features.hasBackyard || false,
      houseScreened: form.features.houseScreened || false,
      workFromHome: form.features.workFromHome || false,
      timeWithPet: form.features.timeWithPet || 0,
      streetAccess: form.features.streetAccess || false,
      hasPurchasingPowerToCastrate: form.features.hasPurchasingPowerToCastrate || false,
      hasPurchasingPowerToVaccinate: form.features.hasPurchasingPowerToVaccinate || false,
      hasPurchasingPowerToVeterinaryNeeds: form.features.hasPurchasingPowerToVeterinaryNeeds || false,
    },
    id: "",
  };
};

const submitRegistration = async () => {
    if (!selectedUserType.value) {
      userTypeError.value = 'Selecione uma opção: Tutor temporário ou Adotante';
      return;
    }
    userTypeError.value = '';

    const data = buildCreateCustomerPayload();
    try {
      if (selectedUserType.value === 'temporary') {
        const response = await registerGuardianTemporaryAPI(data);
        console.log('Cadastro temporário concluído OK:', response);
        alert('Cadastro temporário concluído com sucesso!');
      } else {
        const response = await registerCustomerAPI(data);
        console.log('Cadastro de adotante concluído OK:', response);
        alert('Cadastro de adotante concluído com sucesso!');
      }
      router.push('/login');
    } catch (error) {
      console.error('Erro ao enviar cadastro:', error);
      alert(`Erro ao enviar cadastro: ${error instanceof Error ? error.message : 'Erro desconhecido'}`);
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
