<template>
  <div class="flex flex-row justify-center items-center pt-3">
    <span class="text-6xl font-[chewy]"> PetMatch </span>
    <img class="w-18" src="@/assets/petmatchlogo.png" alt="Logo do PetMatch" />
  </div>
  <form class="flex flex-col items-center pt-10" @submit.prevent>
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

    <!-- Etapa 3 -->
    <span v-show="currentRegisterStep === 3" class="flex flex-col gap-3 items-center">
      <h3 class="text-lg font-semibold mb-2">Preferências de Pet</h3>
      <Input 
        class="h-11 w-2xs" 
        v-model="form.wishes.petType.species" 
        placeholder="Espécie (ex: Cão, Gato)" 
      />
      <Input 
        class="h-11 w-2xs" 
        v-model="form.wishes.petType.breed" 
        placeholder="Raça (opcional)" 
      />
      <div class="flex gap-2">
        <Input 
          class="h-11 w-xs" 
          type="number" 
          :model-value="form.wishes.petAge.ageBetweenStart ?? ''"
          @update:model-value="(v: string | number | undefined) => form.wishes.petAge.ageBetweenStart = v ? Number(v) : null"
          placeholder="Idade mínima (meses)" 
        />
        <Input 
          class="h-11 w-xs" 
          type="number" 
          :model-value="form.wishes.petAge.ageBetweenEnd ?? ''"
          @update:model-value="(v: string | number | undefined) => form.wishes.petAge.ageBetweenEnd = v ? Number(v) : null"
          placeholder="Idade máxima (meses)" 
        />
      </div>
      <Input 
        class="h-11 w-2xs" 
        v-model="form.wishes.size" 
        placeholder="Tamanho (ex: Pequeno, Médio, Grande)" 
      />
      <Input 
        class="h-11 w-2xs" 
        v-model="form.wishes.temperament" 
        placeholder="Temperamento (ex: Calmo, Ativo)" 
      />
      <Input 
        class="h-11 w-2xs" 
        v-model="form.wishes.activityLevel" 
        placeholder="Nível de atividade (ex: Baixo, Médio, Alto)" 
      />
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
        placeholder="Necessidades especiais que você pode atender" 
        v-model="form.wishes.acceptsSpecialNeeds" 
      />
    </span>

    <!-- Etapa 4 -->
    <span v-show="currentRegisterStep === 4" class="flex flex-col gap-3 items-center">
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

    <!-- Etapa 5 - Foto e Biografia -->
    <span v-show="currentRegisterStep === 5" class="flex flex-col gap-3 items-center">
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
        @click="(currentRegisterStep !== 5) ? goToNextStep() : registerCustomer()"
      >
        {{ (currentRegisterStep === 5) ? "Finalizar Cadastro" : "Próximo" }}
      </Button>
    </div>



    <div class="py-5">
      Já possui uma conta?
      <span class="text-blue-500 cursor-pointer" @click="() => router.push('/login')">Entrar</span>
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
import { registerCustomer as registerCustomerAPI } from "@/http/customer";
import CheckboxField from "@/components/CheckboxField.vue";
import { fetchAddressByCEP, validateCEP } from "@/lib/cep";
import { brazilianStates } from "@/lib/states";

const router = useRouter();
const { getters } = useStore();

const currentRegisterStep = ref<1 | 2 | 3 | 4 | 5>(1);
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
  if (validateStep() && currentRegisterStep.value < 5) {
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

  // Monta o JSON no formato esperado pela API
  const data: any = {
    customer: {
      name: form.customer.name || "",
      email: form.customer.email || "",
      password: form.customer.password || ""
    },
    customerInfo: {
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
      biography: form.customerInfo.biography || ""
    },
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
    wishes: {
      petType: {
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
      specialNeeds: form.wishes.acceptsSpecialNeeds ? ["SPECIAL_CARE"] : ["NONE"],
      leashTrainedPreferred: form.wishes.leashTrainedPreferred || false,
      apartmentFriendly: form.wishes.apartmentFriendly || false,
      litterBoxTrainedPreferred: form.wishes.litterBoxTrainedPreferred || false,
      indoorOnly: form.wishes.indoorOnly || false
    },
    features: {
      ownsOtherAnimals: form.features.ownsOtherAnimals || false,
      hasBackyard: form.features.hasBackyard || false,
      houseScreened: form.features.houseScreened || false,
      workFromHome: form.features.workFromHome || false,
      timeWithPet: form.features.timeWithPet || 0,
      streetAccess: form.features.streetAccess || false,
      hasPurchasingPowerToCastrate: form.features.hasPurchasingPowerToCastrate || false,
      hasPurchasingPowerToVaccinate: form.features.hasPurchasingPowerToVaccinate || false,
      hasPurchasingPowerToVeterinaryNeeds: form.features.hasPurchasingPowerToVeterinaryNeeds || false
    }
  };
  
  // Log detalhado para debug
  console.log("Dados coletados para envio:", JSON.stringify(data, null, 2));
  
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
