<template>
  <!-- Overlay de loading -->
  <div v-if="isLoading" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div class="bg-white rounded-lg p-6 flex flex-col items-center gap-4">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      <p class="text-lg font-semibold">Carregando dados...</p>
      <p class="text-sm text-gray-600">Aguarde um momento</p>
    </div>
  </div>

  <HeaderComponent />
  <div class="flex flex-col min-h-screen pb-20 bg-gray-50">
    <div class="flex flex-col sm:flex-row items-center justify-between px-3 mb-4 bg-white shadow-sm py-3">
      <h2 class="text-xl sm:text-2xl font-bold my-2 sm:my-3 text-center sm:text-left">Editar Perfil</h2>
      <div class="flex items-center gap-2 sm:gap-3">
        <Button 
          class="bg-blue-500 hover:bg-blue-600 text-sm sm:text-base px-3 py-2" 
          @click="goBack"
        >
          Voltar
        </Button>
      </div>
    </div>

    <form class="flex flex-col items-center px-4 pb-6 flex-1" @submit.prevent="saveProfile">
      <!-- Indicador de progresso -->
      <div class="flex items-center justify-center w-full mb-6 overflow-x-auto px-2">
        <div class="flex items-center space-x-1 sm:space-x-2 min-w-max">
          <div v-for="step in 5" :key="step" 
               class="flex items-center"
               :class="step < currentStep ? 'text-green-500' : step === currentStep ? 'text-blue-500' : 'text-gray-400'">
            <div class="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center text-xs sm:text-sm font-semibold"
                 :class="step < currentStep ? 'border-green-500 bg-green-500 text-white' : 
                         step === currentStep ? 'border-blue-500 bg-blue-500 text-white' : 
                         'border-gray-300 bg-gray-100'">
              <span v-if="step < currentStep">✓</span>
              <span v-else>{{ step }}</span>
            </div>
            <span v-if="step < 5" class="w-6 sm:w-12 h-1 mx-1 sm:mx-2"
                  :class="step < currentStep ? 'bg-green-500' : 'bg-gray-300'"></span>
          </div>
        </div>
      </div>

      <!-- Etapa 1 - Dados Básicos -->
      <span v-show="currentStep === 1" class="flex flex-col gap-3 items-center w-full max-w-md">
        <h3 class="text-lg font-semibold mb-2">Dados Básicos</h3>
        
        <Input 
          class="h-11 w-full max-w-sm" 
          v-model="form.customer.name" 
          placeholder="Nome completo" 
          :class="{ 'border-red-500': errors.name }"
        />
        <span v-if="hasAttemptedValidation && errors.name" class="text-red-500 text-sm -mt-2 w-full max-w-sm text-center">{{ errors.name }}</span>
        
        <Input 
          class="h-11 w-full max-w-sm" 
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
        <div class="flex items-center gap-2 w-full max-w-sm">
          <span v-if="errors.email" class="text-red-500 text-sm">{{ errors.email }}</span>
          <span v-else-if="emailValidationState === 'valid'" class="text-green-500 text-sm">✓ E-mail disponível</span>
          <div v-if="isCheckingEmail" class="flex items-center gap-1 text-blue-500 text-sm">
            <div class="animate-spin rounded-full h-3 w-3 border-b-2 border-blue-500"></div>
            <span>Verificando...</span>
          </div>
        </div>
        
        <Input 
          class="h-11 w-full max-w-sm" 
          type="tel" 
          v-model="form.customerInfo.phone" 
          placeholder="Telefone (11) 99999-9999" 
          :class="{ 'border-red-500': hasAttemptedValidation && errors.phone }"
          @input="formatPhone"
          @keypress="allowOnlyNumbers"
        />
        <span v-if="hasAttemptedValidation && errors.phone" class="text-red-500 text-sm -mt-2 w-full max-w-sm text-center">{{ errors.phone }}</span>
        
        <Input 
          class="h-11 w-full max-w-sm" 
          v-model="form.customerInfo.cpf" 
          placeholder="CPF (000.000.000-00)" 
          :class="{ 
            'border-red-500': hasAttemptedValidation && errors.cpf,
            'border-green-500': cpfValidationState === 'valid',
            'border-blue-500': cpfValidationState === 'checking'
          }"
          @input="formatCPF"
          @keypress="allowOnlyNumbers"
          maxlength="14"
        />
        <div class="flex items-center gap-2 w-full max-w-sm">
          <span v-if="errors.cpf" class="text-red-500 text-sm">{{ errors.cpf }}</span>
          <span v-else-if="cpfValidationState === 'valid'" class="text-green-500 text-sm">✓ CPF disponível</span>
          <div v-if="isCheckingCpf" class="flex items-center gap-1 text-blue-500 text-sm">
            <div class="animate-spin rounded-full h-3 w-3 border-b-2 border-blue-500"></div>
            <span>Verificando...</span>
          </div>
        </div>
        
        <Input 
          class="h-11 w-full max-w-sm" 
          type="password" 
          v-model="form.customer.password" 
          placeholder="Nova senha (deixe em branco para manter a atual)" 
        />
        
        <Input 
          class="h-11 w-full max-w-sm" 
          type="password" 
          v-model="confirmPassword" 
          placeholder="Confirme a nova senha" 
          :class="{ 'border-red-500': hasAttemptedValidation && errors.confirmPassword }"
        />
        <span v-if="hasAttemptedValidation && errors.confirmPassword" class="text-red-500 text-sm -mt-2 w-full max-w-sm text-center">{{ errors.confirmPassword }}</span>
      </span>

      <!-- Etapa 2 - Endereço -->
      <span v-show="currentStep === 2" class="flex flex-col gap-3 items-center w-full max-w-md">
        <h3 class="text-lg font-semibold mb-2">Endereço</h3>
        
        <Input 
          class="h-11 w-full max-w-sm" 
          v-model="form.address.zipCode" 
          placeholder="CEP (00000-000)" 
          :class="{ 'border-red-500': hasAttemptedValidation && errors.zipCode }"
          @input="formatCEP"
          @keypress="allowOnlyNumbers"
          @blur="searchAddressByCEP"
          maxlength="9"
        />
        <span v-if="hasAttemptedValidation && errors.zipCode" class="text-red-500 text-sm -mt-2 w-full max-w-sm text-center">{{ errors.zipCode }}</span>
        <span v-if="cepError" class="text-red-500 text-sm -mt-2 w-full max-w-sm text-center">{{ cepError }}</span>
        
        <Input 
          class="h-11 w-full max-w-sm" 
          v-model="form.address.street" 
          placeholder="Rua" 
          :class="{ 'border-red-500': hasAttemptedValidation && errors.street }"
        />
        <span v-if="hasAttemptedValidation && errors.street" class="text-red-500 text-sm -mt-2 w-full max-w-sm text-center">{{ errors.street }}</span>
        
        <Input 
          class="h-11 w-full max-w-sm" 
          type="number" 
          :model-value="form.address.number || ''"
          @update:model-value="(value) => form.address.number = value ? Number(value) : null"
          placeholder="Número" 
          :class="{ 'border-red-500': hasAttemptedValidation && errors.number }"
          min="1"
        />
        <span v-if="hasAttemptedValidation && errors.number" class="text-red-500 text-sm -mt-2 w-full max-w-sm text-center">{{ errors.number }}</span>
        
        <CheckboxField
          v-model="form.address.isApartment"
          label="É apartamento?"
        />
        <Input
          class="h-11 w-full max-w-sm"
          v-model="form.address.apartmentNumber"
          placeholder="Complemento"
        />
        
        <Input 
          class="h-11 w-full max-w-sm" 
          v-model="form.address.neighborhood" 
          placeholder="Bairro" 
          :class="{ 'border-red-500': hasAttemptedValidation && errors.neighborhood }"
        />
        <span v-if="hasAttemptedValidation && errors.neighborhood" class="text-red-500 text-sm -mt-2 w-full max-w-sm text-center">{{ errors.neighborhood }}</span>
        
        <Input 
          class="h-11 w-full max-w-sm" 
          v-model="form.address.city" 
          placeholder="Cidade" 
          :class="{ 'border-red-500': hasAttemptedValidation && errors.city }"
        />
        <span v-if="hasAttemptedValidation && errors.city" class="text-red-500 text-sm -mt-2 w-full max-w-sm text-center">{{ errors.city }}</span>
        
        <Select v-model="form.address.state" :class="{ 'border-red-500': hasAttemptedValidation && errors.state }">
          <SelectTrigger class="h-11 w-full max-w-sm">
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
        <span v-if="hasAttemptedValidation && errors.state" class="text-red-500 text-sm -mt-2 w-full max-w-sm text-center">{{ errors.state }}</span>
      </span>

      <!-- Etapa 3 - Foto e Biografia -->
      <span v-show="currentStep === 3" class="flex flex-col gap-3 items-center w-full max-w-md">
        <h3 class="text-lg font-semibold mb-2">Foto e Biografia</h3>
        
        <!-- Upload de foto -->
        <div class="flex flex-col items-center space-y-3">
          <label class="text-sm text-gray-600">Foto do Perfil</label>
          <div class="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full border-2 border-gray-300 overflow-hidden cursor-pointer"
            @click="triggerFileInput" :class="!photoPreview ? 'bg-[url(@/assets/user.png)] bg-cover bg-center' : ''">
            <img v-if="photoPreview" :src="photoPreview" alt="Foto do perfil" class="w-full h-full object-cover" />
            <div v-if="!photoPreview"
              class="absolute inset-0 flex items-center justify-center text-amber-50 text-xl sm:text-2xl bg-black/20">
              +
            </div>
            <input type="file" accept="image/*" ref="fileInput" class="hidden" @change="onPhotoChange" />
          </div>
          <span class="text-gray-600 text-sm text-center">Clique para selecionar uma foto</span>
          
          <!-- Debug info para desenvolvimento -->
          <div v-if="photoPreview" class="text-xs text-gray-500 text-center">
            Foto carregada: {{ photoPreview.substring(0, 30) }}...
          </div>
          <div v-else class="text-xs text-gray-500 text-center">
            Nenhuma foto carregada
          </div>
        </div>

        <!-- Biografia -->
        <Textarea 
          class="w-full max-w-sm h-32" 
          placeholder="Conte um pouco sobre você (opcional)" 
          v-model="form.customerInfo.biography" 
        />
      </span>

      <!-- Etapa 4 - Preferências de Pet -->
      <span v-show="currentStep === 4" class="flex flex-col gap-3 items-center w-full max-w-md">
        <h3 class="text-lg font-semibold mb-2">Preferências de Pet</h3>
        <Select v-model="form.wishes.petType.species">
          <SelectTrigger class="h-11 w-full max-w-sm">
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
          class="h-11 w-full max-w-sm" 
          v-model="form.wishes.petType.breed" 
          placeholder="Raça (opcional)" 
        />
        <div class="flex flex-col gap-2 w-full max-w-sm">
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
          <SelectTrigger class="h-11 w-full max-w-sm">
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
          <SelectTrigger class="h-11 w-full max-w-sm">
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
            </SelectGroup>
          </SelectContent>
        </Select>

        <Select v-model="form.wishes.activityLevel">
          <SelectTrigger class="h-11 w-full max-w-sm">
            <SelectValue placeholder="Nível de Atividade" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Nível de Atividade</SelectLabel>
              <SelectItem value="SEDENTARY"><SelectItemText>Sedentário</SelectItemText></SelectItem>
              <SelectItem value="LIGHT"><SelectItemText>Leve</SelectItemText></SelectItem>
              <SelectItem value="MODERATE"><SelectItemText>Moderado</SelectItemText></SelectItem>
              <SelectItem value="HIGH"><SelectItemText>Alto</SelectItemText></SelectItem>
              <SelectItem value="HYPERACTIVE"><SelectItemText>Hiperativo</SelectItemText></SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>

        <div class="flex flex-col gap-2 w-full max-w-sm">
          <CheckboxField
            v-model="form.wishes.goodWithKidsRequired"
            label="Bom com crianças"
          />
          <CheckboxField
            v-model="form.wishes.goodWithPetsRequired"
            label="Bom com outros pets"
          />
          <CheckboxField
            v-model="form.wishes.neuteredOnly"
            label="Apenas castrados"
          />
          <CheckboxField
            v-model="form.wishes.vaccinatedOnly"
            label="Apenas vacinados"
          />
          <CheckboxField
            v-model="form.wishes.grooming"
            label="Aceita tosa"
          />
          <CheckboxField
            v-model="form.wishes.leashTrainedPreferred"
            label="Preferencialmente treinado com coleira"
          />
          <CheckboxField
            v-model="form.wishes.apartmentFriendly"
            label="Adequado para apartamento"
          />
          <CheckboxField
            v-model="form.wishes.litterBoxTrainedPreferred"
            label="Preferencialmente treinado com caixa de areia"
          />
          <CheckboxField
            v-model="form.wishes.indoorOnly"
            label="Apenas para ficar dentro de casa"
          />
        </div>

                 <!-- Campo de necessidades especiais oculto - sempre enviado como NONE -->
         <!-- <Select v-model="form.wishes.acceptsSpecialNeeds">
          <SelectTrigger class="h-11 w-full max-w-sm">
            <SelectValue placeholder="Aceita pets com necessidades especiais?" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Necessidades Especiais</SelectLabel>
              <SelectItem value="NONE"><SelectItemText>Não</SelectItemText></SelectItem>
              <SelectItem value="PHYSICAL"><SelectItemText>Físicas</SelectItemText></SelectItem>
              <SelectItem value="BEHAVIORAL"><SelectItemText>Comportamentais</SelectItemText></SelectItem>
              <SelectItem value="MEDICAL"><SelectItemText>Médicas</SelectItemText></SelectItem>
              <SelectItem value="ALL"><SelectItemText>Todas</SelectItemText></SelectItem>
            </SelectGroup>
          </SelectContent>
         </Select> -->
      </span>

      <!-- Etapa 5 - Características da Casa -->
      <span v-show="currentStep === 5" class="flex flex-col gap-3 items-center w-full max-w-md">
        <h3 class="text-lg font-semibold mb-2">Características da Casa</h3>
        
        <div class="flex flex-col gap-2 w-full max-w-sm">
          <CheckboxField
            v-model="form.features.ownsOtherAnimals"
            label="Possui outros animais"
          />
          <CheckboxField
            v-model="form.features.hasBackyard"
            label="Possui quintal"
          />
          <CheckboxField
            v-model="form.features.houseScreened"
            label="Casa com tela"
          />
          <CheckboxField
            v-model="form.features.workFromHome"
            label="Trabalha de casa"
          />
          <CheckboxField
            v-model="form.features.streetAccess"
            label="Acesso à rua"
          />
          <CheckboxField
            v-model="form.features.hasPurchasingPowerToCastrate"
            label="Tem condições financeiras para castrar"
          />
          <CheckboxField
            v-model="form.features.hasPurchasingPowerToVaccinate"
            label="Tem condições financeiras para vacinar"
          />
          <CheckboxField
            v-model="form.features.hasPurchasingPowerToVeterinaryNeeds"
            label="Tem condições financeiras para cuidados veterinários"
          />
        </div>

        <div class="flex flex-col gap-2 w-full max-w-sm">
          <label class="text-sm font-medium text-center">Tempo disponível para o pet (horas por dia)</label>
          <Input 
            class="h-11" 
            type="number" 
            v-model="form.features.timeWithPet"
            placeholder="Ex: 4" 
            min="0"
            max="24"
          />
        </div>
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
          v-if="currentStep < 5" 
          type="button"
          class="w-full sm:w-auto order-1 sm:order-2"
          @click="nextStep"
        >
          Próximo
        </Button>
        
        <Button 
          v-if="currentStep === 5" 
          type="submit"
          :disabled="isSaving"
          class="bg-green-500 hover:bg-green-600 w-full sm:w-auto order-1"
        >
          <span v-if="isSaving">Salvando...</span>
          <span v-else>Salvar Perfil</span>
        </Button>
      </div>
    </form>
  </div>
  <NavBarComponent />
</template>

<script setup lang="ts">
import HeaderComponent from '@/components/HeaderComponent.vue';
import NavBarComponent from '@/components/NavBarComponent.vue';
import Button from '@/components/ui/button/Button.vue';
import Input from '@/components/ui/input/Input.vue';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectGroup, SelectItem, SelectItemText, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import CheckboxField from '@/components/CheckboxField.vue';
import { useRouter } from 'vue-router';
import { onBeforeMount, ref, watch, nextTick } from 'vue';
import { editCustomer, buildEditCustomerPayload } from '@/http/customer';
import { useUserData } from '@/composables/useUserData';
import { brazilianStates } from '@/lib/states';
import { fetchAddressByCEP, validateCEP } from '@/lib/cep';

const router = useRouter();

// Usa o novo sistema de cache
const { userData, isLoading: userLoading, refreshUserData } = useUserData();

const currentStep = ref<1 | 2 | 3 | 4 | 5>(1);
const isLoading = ref<boolean>(true);
const isSaving = ref<boolean>(false);
const hasAttemptedValidation = ref<boolean>(false);
const confirmPassword = ref<string>('');
const photoPreview = ref<string | null>(null);
const fileInput = ref<HTMLInputElement | null>(null);

// Estados de validação
const emailValidationState = ref<'checking' | 'valid' | 'invalid' | null>(null);
const cpfValidationState = ref<'checking' | 'valid' | 'invalid' | null>(null);
const isCheckingEmail = ref<boolean>(false);
const isCheckingCpf = ref<boolean>(false);
const cepError = ref<string>('');

// Formulário
const form = ref({
  customer: {
    name: '',
    email: '',
    password: ''
  } as {
    name: string;
    email: string;
    password: string;
  },
  customerInfo: {
    cpf: '',
    phone: '',
    biography: '',
    photo: null as string | null
  } as {
    cpf: string;
    phone: string;
    biography: string;
    photo: string | null;
  },
  address: {
    street: '',
    number: null as number | null,
    isApartment: false,
    apartmentNumber: '',
    apartmentBlock: '',
    neighborhood: '',
    city: '',
    state: '' as string,
    zipCode: ''
  } as {
    street: string;
    number: number | null;
    isApartment: boolean;
    apartmentNumber: string;
    apartmentBlock: string;
    neighborhood: string;
    city: string;
    state: string;
    zipCode: string;
  },
    wishes: {
    petType: {
      species: 'DOG' as string,
      breed: ''
    } as {
      species: string;
      breed: string;
    },
    petAge: {
      ageBetweenStart: null as number | null,
      ageBetweenEnd: null as number | null,
      monthOrYear: 'MONTH' as string
    } as {
      ageBetweenStart: number | null;
      ageBetweenEnd: number | null;
      monthOrYear: string;
    },
    size: 'SMALL' as string,
    temperament: 'FRIENDLY' as string,
    activityLevel: 'SEDENTARY' as string,
    goodWithKidsRequired: false,
    goodWithPetsRequired: false,
    neuteredOnly: false,
    vaccinatedOnly: false,
    grooming: false,
    acceptsSpecialNeeds: 'NONE' as string | string[],
    leashTrainedPreferred: false,
    apartmentFriendly: false,
    litterBoxTrainedPreferred: false,
    indoorOnly: false
  } as {
    petType: {
      species: string;
      breed: string;
    };
    petAge: {
      ageBetweenStart: number | null;
      ageBetweenEnd: number | null;
      monthOrYear: string;
    };
    size: string;
    temperament: string;
    activityLevel: string;
    goodWithKidsRequired: boolean;
    goodWithPetsRequired: boolean;
    neuteredOnly: boolean;
    vaccinatedOnly: boolean;
    grooming: boolean;
    acceptsSpecialNeeds: string | string[];
    leashTrainedPreferred: boolean;
    apartmentFriendly: boolean;
    litterBoxTrainedPreferred: boolean;
    indoorOnly: boolean;
  },
  features: {
    ownsOtherAnimals: false,
    hasBackyard: false,
    houseScreened: false,
    workFromHome: false,
    timeWithPet: 0,
    streetAccess: false,
    hasPurchasingPowerToCastrate: false,
    hasPurchasingPowerToVaccinate: false,
    hasPurchasingPowerToVeterinaryNeeds: false
  } as {
    ownsOtherAnimals: boolean;
    hasBackyard: boolean;
    houseScreened: boolean;
    workFromHome: boolean;
    timeWithPet: number;
    streetAccess: boolean;
    hasPurchasingPowerToCastrate: boolean;
    hasPurchasingPowerToVaccinate: boolean;
    hasPurchasingPowerToVeterinaryNeeds: boolean;
  }
});

// Erros de validação
const errors = ref({
  name: '',
  email: '',
  phone: '',
  cpf: '',
  confirmPassword: '',
  zipCode: '',
  street: '',
  number: '',
  neighborhood: '',
  city: '',
  state: ''
});

const goBack = () => {
  router.push('/profile');
};

// Funções de formatação e validação
const formatCEP = (event: Event) => {
  let value = (event.target as HTMLInputElement).value.replace(/\D/g, '');
  value = value.replace(/(\d{5})(\d)/, '$1-$2');
  form.value.address.zipCode = value;
};

const formatPhone = (event: Event) => {
  let value = (event.target as HTMLInputElement).value.replace(/\D/g, '');
  value = value.replace(/(\d{2})(\d)/, '($1) $2');
  value = value.replace(/(\d{5})(\d)/, '$1-$2');
  form.value.customerInfo.phone = value;
};

const formatCPF = (event: Event) => {
  let value = (event.target as HTMLInputElement).value.replace(/\D/g, '');
  value = value.replace(/(\d{3})(\d)/, '$1.$2');
  value = value.replace(/(\d{3})(\d)/, '$1.$2');
  value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  form.value.customerInfo.cpf = value;
  
  // Chama a validação em tempo real após formatar
  checkCpfInRealTime();
};

const allowOnlyNumbers = (event: KeyboardEvent) => {
  const key = event.key;
  if (!/\d/.test(key) && key !== 'Backspace' && key !== 'Delete' && key !== 'Tab' && key !== 'ArrowLeft' && key !== 'ArrowRight') {
    event.preventDefault();
  }
};

const searchAddressByCEP = async () => {
  const cep = form.value.address.zipCode;
  if (!validateCEP(cep)) {
    cepError.value = 'CEP inválido';
    return;
  }

  cepError.value = '';

  try {
    const addressData = await fetchAddressByCEP(cep);
    
    if (addressData) {
      form.value.address.street = addressData.logradouro;
      form.value.address.neighborhood = addressData.bairro;
      form.value.address.city = addressData.localidade;
      form.value.address.state = addressData.uf;
      form.value.address.zipCode = addressData.cep;
    } else {
      cepError.value = 'CEP não encontrado';
    }
  } catch (error) {
    cepError.value = 'Erro ao buscar CEP';
  }
};

const nextStep = () => {
  if (currentStep.value < 5) {
    // Validação básica antes de avançar
    let canAdvance = true;
    
    if (currentStep.value === 1) {
      // Validar dados básicos
      if (!form.value.customer.name?.trim() || !form.value.customer.email?.trim() || 
          !form.value.customerInfo.phone?.trim() || !form.value.customerInfo.cpf?.trim()) {
        alert('Por favor, preencha todos os campos obrigatórios antes de continuar.');
        canAdvance = false;
      }
    } else if (currentStep.value === 2) {
      // Validar endereço
      if (!form.value.address.zipCode?.trim() || !form.value.address.street?.trim() || 
          !form.value.address.number || !form.value.address.neighborhood?.trim() || 
          !form.value.address.city?.trim() || !form.value.address.state?.trim()) {
        alert('Por favor, preencha todos os campos de endereço antes de continuar.');
        canAdvance = false;
      }
    }
    
    if (canAdvance) {
      currentStep.value++;
    }
  }
};

const previousStep = () => {
  if (currentStep.value > 1) {
    currentStep.value--;
  }
};

const triggerFileInput = (): void => {
  fileInput.value?.click();
};

const onPhotoChange = (event: Event) => {
  const input = event.target as HTMLInputElement;
  if (!input.files || input.files.length === 0) return;

  const file = input.files[0];
  if (!file.type.startsWith("image/")) return;

  const reader = new FileReader();
  reader.onload = () => {
    const result = reader.result as string;
    console.log('Nova foto selecionada:', result ? 'Presente' : 'Ausente');
    
    photoPreview.value = result;
    form.value.customerInfo.photo = result;
    
    console.log('photoPreview atualizado:', photoPreview.value ? 'Presente' : 'Ausente');
    console.log('form.customerInfo.photo atualizado:', form.value.customerInfo.photo ? 'Presente' : 'Ausente');
  };
  reader.readAsDataURL(file);
};

const checkEmailInRealTime = async () => {
  const email = form.value.customer.email;
  console.log('[EditProfileView] checkEmailInRealTime - Email:', email);
  
  if (!email || form.value.customer.email === '') {
    console.log('[EditProfileView] Email vazio, limpando estado');
    emailValidationState.value = null;
    return;
  }

  // Se o email não mudou, não precisa verificar novamente
  if (form.value.customer.email === originalUserData.value?.customerInfo?.customer?.email) {
    console.log('[EditProfileView] Email não mudou, mantendo como válido');
    emailValidationState.value = 'valid';
    return;
  }

  // Valida formato do email primeiro
  if (!validateEmail(form.value.customer.email)) {
    console.log('[EditProfileView] Email com formato inválido');
    emailValidationState.value = 'invalid';
    return;
  }

  console.log('[EditProfileView] Iniciando verificação do email:', email);
  emailValidationState.value = 'checking';
  isCheckingEmail.value = true;

  try {
    // Verifica se o email já existe no backend
    const { checkEmailExists } = await import('@/http/customer');
    const exists = await checkEmailExists(form.value.customer.email);
    console.log('[EditProfileView] Resultado da verificação:', exists);
    
    if (exists) {
      console.log('[EditProfileView] Email já existe!');
      emailValidationState.value = 'invalid';
      errors.value.email = 'Este e-mail já foi cadastrado';
    } else {
      console.log('[EditProfileView] Email disponível!');
      emailValidationState.value = 'valid';
      errors.value.email = '';
    }
  } catch (error) {
    console.error('[EditProfileView] Erro ao verificar email:', error);
    emailValidationState.value = 'invalid';
    errors.value.email = 'Erro ao verificar disponibilidade do e-mail';
  } finally {
    isCheckingEmail.value = false;
  }
};

const checkCpfInRealTime = async () => {
  const cpf = form.value.customerInfo.cpf;
  console.log('[EditProfileView] checkCpfInRealTime - CPF:', cpf);
  
  if (!cpf || form.value.customerInfo.cpf === '') {
    console.log('[EditProfileView] CPF vazio, limpando estado');
    cpfValidationState.value = null;
    return;
  }

  // Se o CPF não mudou, não precisa verificar novamente
  if (form.value.customerInfo.cpf === originalUserData.value?.customerInfo?.cpf) {
    console.log('[EditProfileView] CPF não mudou, mantendo como válido');
    cpfValidationState.value = 'valid';
    return;
  }

  // Valida formato do CPF primeiro
  if (!validateCPF(form.value.customerInfo.cpf)) {
    console.log('[EditProfileView] CPF com formato inválido');
    cpfValidationState.value = 'invalid';
    return;
  }

  console.log('[EditProfileView] Iniciando verificação do CPF:', cpf);
  cpfValidationState.value = 'checking';
  isCheckingCpf.value = true;

  try {
    // Verifica se o CPF já existe no backend (envia sem formatação)
    const { checkCpfExists } = await import('@/http/customer');
    const exists = await checkCpfExists(form.value.customerInfo.cpf);
    console.log('[EditProfileView] Resultado da verificação:', exists);
    
    if (exists) {
      console.log('[EditProfileView] CPF já existe!');
      cpfValidationState.value = 'invalid';
      errors.value.cpf = 'Este CPF já foi cadastrado';
    } else {
      console.log('[EditProfileView] CPF disponível!');
      cpfValidationState.value = 'valid';
      errors.value.cpf = '';
    }
  } catch (error) {
    console.error('[EditProfileView] Erro ao verificar CPF:', error);
    cpfValidationState.value = 'invalid';
    errors.value.cpf = 'Erro ao verificar disponibilidade do CPF';
  } finally {
    isCheckingCpf.value = false;
  }
};

// Funções de validação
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

const validateForm = (): boolean => {
  hasAttemptedValidation.value = true;
  let isValid = true;

  // Resetar erros
  Object.keys(errors.value).forEach(key => {
    (errors.value as any)[key] = '';
  });

  // Validações básicas
  if (!form.value.customer.name?.trim()) {
    errors.value.name = 'Nome é obrigatório';
    isValid = false;
  } else if (form.value.customer.name.trim().length < 2) {
    errors.value.name = 'Nome deve ter pelo menos 2 caracteres';
    isValid = false;
  }

  if (!form.value.customer.email?.trim()) {
    errors.value.email = 'E-mail é obrigatório';
    isValid = false;
  } else if (!validateEmail(form.value.customer.email.trim())) {
    errors.value.email = 'E-mail deve ter um formato válido';
    isValid = false;
  }

  if (!form.value.customerInfo.phone?.trim()) {
    errors.value.phone = 'Telefone é obrigatório';
    isValid = false;
  } else if (form.value.customerInfo.phone.replace(/\D/g, '').length < 10) {
    errors.value.phone = 'Telefone deve ter pelo menos 10 dígitos';
    isValid = false;
  }

  if (!form.value.customerInfo.cpf?.trim()) {
    errors.value.cpf = 'CPF é obrigatório';
    isValid = false;
  } else if (!validateCPF(form.value.customerInfo.cpf.trim())) {
    errors.value.cpf = 'CPF deve ter 11 dígitos e ser válido';
    isValid = false;
  }

  // Validação de senha se foi preenchida
  if (form.value.customer.password) {
    if (form.value.customer.password.length < 6) {
      errors.value.confirmPassword = 'Senha deve ter pelo menos 6 caracteres';
      isValid = false;
    } else if (form.value.customer.password !== confirmPassword.value) {
      errors.value.confirmPassword = 'As senhas não coincidem';
      isValid = false;
    }
  }

  // Validações de endereço
  if (!form.value.address.zipCode?.trim()) {
    errors.value.zipCode = 'CEP é obrigatório';
    isValid = false;
  } else if (form.value.address.zipCode.replace(/\D/g, '').length !== 8) {
    errors.value.zipCode = 'CEP deve ter 8 dígitos';
    isValid = false;
  }

  if (!form.value.address.street?.trim()) {
    errors.value.street = 'Rua é obrigatória';
    isValid = false;
  }

  if (!form.value.address.number) {
    errors.value.number = 'Número é obrigatório';
    isValid = false;
  }

  if (!form.value.address.neighborhood?.trim()) {
    errors.value.neighborhood = 'Bairro é obrigatório';
    isValid = false;
  }

  if (!form.value.address.city?.trim()) {
    errors.value.city = 'Cidade é obrigatória';
    isValid = false;
  }

  if (!form.value.address.state?.trim()) {
    errors.value.state = 'Estado é obrigatório';
    isValid = false;
  }

  // Validação das idades dos pets
  if (form.value.wishes.petAge.ageBetweenStart && form.value.wishes.petAge.ageBetweenEnd) {
    if (form.value.wishes.petAge.ageBetweenStart >= form.value.wishes.petAge.ageBetweenEnd) {
      alert('A idade mínima deve ser menor que a idade máxima');
      isValid = false;
    }
  }

  return isValid;
};

const saveProfile = async () => {
  if (!validateForm()) {
    return;
  }

  isSaving.value = true;

  try {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      throw new Error('ID do usuário não encontrado');
    }
    
    const payload = buildEditCustomerPayload(form.value, userId);

    await editCustomer(payload);
    
    // Mostrar mensagem de sucesso
    alert('Perfil atualizado com sucesso!');
    
    // Redirecionar para o perfil
    router.push('/profile');
  } catch (error) {
    console.error('Erro ao salvar perfil:', error);
    
    let errorMessage = 'Erro ao salvar perfil. Tente novamente.';
    if (error instanceof Error) {
      errorMessage = error.message;
    }
    
    alert(errorMessage);
  } finally {
    isSaving.value = false;
  }
};

// Função para limpar o formulário
const clearForm = () => {
  form.value = {
    customer: {
      name: '',
      email: '',
      password: ''
    },
    customerInfo: {
      cpf: '',
      phone: '',
      biography: '',
      photo: null
    },
    address: {
      street: '',
      number: null,
      isApartment: false,
      apartmentNumber: '',
      apartmentBlock: '',
      neighborhood: '',
      city: '',
      state: '',
      zipCode: ''
    },
    wishes: {
      petType: {
        species: 'DOG',
        breed: ''
      },
      petAge: {
        ageBetweenStart: null,
        ageBetweenEnd: null,
        monthOrYear: 'MONTH'
      },
      size: 'SMALL',
      temperament: 'FRIENDLY',
      activityLevel: 'SEDENTARY',
      goodWithKidsRequired: false,
      goodWithPetsRequired: false,
      neuteredOnly: false,
      vaccinatedOnly: false,
      grooming: false,
      acceptsSpecialNeeds: 'NONE',
      leashTrainedPreferred: false,
      apartmentFriendly: false,
      litterBoxTrainedPreferred: false,
      indoorOnly: false
    },
    features: {
      ownsOtherAnimals: false,
      hasBackyard: false,
      houseScreened: false,
      workFromHome: false,
      timeWithPet: 0,
      streetAccess: false,
      hasPurchasingPowerToCastrate: false,
      hasPurchasingPowerToVaccinate: false,
      hasPurchasingPowerToVeterinaryNeeds: false
    }
  };
  
  // Limpar outros estados
  currentStep.value = 1;
  confirmPassword.value = '';
  photoPreview.value = null;
  hasAttemptedValidation.value = false;
  emailValidationState.value = null;
  cpfValidationState.value = null;
  isCheckingEmail.value = false;
  isCheckingCpf.value = false;
  cepError.value = '';
  
  // Limpar erros
  Object.keys(errors.value).forEach(key => {
    (errors.value as any)[key] = '';
  });
};

// Funções para salvar e carregar progresso
const saveFormProgress = () => {
  // Função mantida para compatibilidade, mas não faz mais nada
};

const loadFormProgress = () => {
  // Função mantida para compatibilidade, mas não faz mais nada
  return false;
};

const clearFormProgress = () => {
  // Função mantida para compatibilidade, mas não faz mais nada
};

// Dados originais do usuário para comparação
const originalUserData = ref<any>(null);

const loadUserData = async () => {
  try {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      router.push('/login');
      return;
    }

    // Usa o novo sistema de cache
    const userData = await refreshUserData(); // Força atualização
    originalUserData.value = userData;
    
    console.log('Dados do usuário carregados:', userData);
    console.log('Estrutura customerInfo:', userData?.customerInfo);
    console.log('Foto na customerInfo:', userData?.customerInfo?.photo);

    // Preencher o formulário com os dados existentes
    if (userData?.customerInfo) {
      if (userData.customerInfo.customer) {
        form.value.customer.name = userData.customerInfo.customer.name || '';
        form.value.customer.email = userData.customerInfo.customer.email || '';
      }
      form.value.customerInfo.cpf = userData.customerInfo.cpf || '';
      form.value.customerInfo.phone = userData.customerInfo.phone || '';
      form.value.customerInfo.biography = userData.customerInfo.biography || '';
      
      // Carregar foto do perfil
      let userPhoto = userData.customerInfo.photo;
      console.log('Foto do usuário carregada:', userPhoto ? 'Presente' : 'Ausente');
      console.log('Tipo da foto:', typeof userPhoto);
      console.log('Tamanho da foto:', userPhoto ? userPhoto.length : 'N/A');
      
      // Verificar se a foto está em outros locais possíveis
      if (!userPhoto) {
        console.log('Verificando outros locais possíveis para a foto...');
        console.log('Foto em userData.photo:', userData.photo);
        console.log('Foto em userData.customerInfo.customer.photo:', userData.customerInfo.customer?.photo);
        console.log('Foto em userData.customer.photo:', userData.customer?.photo);
        
        // Tentar encontrar a foto em outros locais
        userPhoto = userData.photo || 
                   userData.customerInfo.customer?.photo || 
                   userData.customer?.photo || 
                   null;
        
        if (userPhoto) {
          console.log('Foto encontrada em local alternativo:', userPhoto ? 'Presente' : 'Ausente');
        }
      }
      
      // Verificar se a foto é válida (base64 ou URL)
      if (userPhoto) {
        if (userPhoto.startsWith('data:image/')) {
          console.log('Foto válida encontrada (base64 com prefixo)');
        } else if (userPhoto.startsWith('http')) {
          console.log('Foto válida encontrada (URL)');
        } else if (typeof userPhoto === 'string' && userPhoto.length > 100) {
          // Pode ser base64 sem o prefixo data:image/
          console.log('Possível base64 sem prefixo encontrado, adicionando prefixo...');
          userPhoto = `data:image/jpeg;base64,${userPhoto}`;
          console.log('Foto com prefixo adicionado:', userPhoto.substring(0, 50) + '...');
        } else {
          console.log('Formato de foto não reconhecido:', typeof userPhoto);
          if (typeof userPhoto === 'string') {
            console.log('Conteúdo da foto:', userPhoto.substring(0, 100) + '...');
          }
        }
      }
      
      // Atualizar o formulário e preview com a foto encontrada
      form.value.customerInfo.photo = userPhoto || null;
      photoPreview.value = userPhoto || null;
      
      console.log('photoPreview atualizado:', photoPreview.value ? 'Presente' : 'Ausente');
      console.log('form.customerInfo.photo atualizado:', form.value.customerInfo.photo ? 'Presente' : 'Ausente');
      
      // Verificar se a foto foi realmente definida
      if (photoPreview.value) {
        console.log('Foto carregada com sucesso no photoPreview');
        console.log('Foto carregada com sucesso no form.customerInfo.photo');
      } else {
        console.log('Nenhuma foto foi carregada');
      }

      if (userData.customerInfo.address) {
        form.value.address.street = userData.customerInfo.address.street || '';
        form.value.address.number = userData.customerInfo.address.number ?? null;
        form.value.address.isApartment = userData.customerInfo.address.isApartment ?? false;
        form.value.address.apartmentNumber = userData.customerInfo.address.apartmentNumber || '';
        form.value.address.apartmentBlock = userData.customerInfo.address.apartmentBlock || '';
        form.value.address.neighborhood = userData.customerInfo.address.neighborhood || '';
        form.value.address.city = userData.customerInfo.address.city || '';
        form.value.address.state = userData.customerInfo.address.state || '';
        form.value.address.zipCode = userData.customerInfo.address.zipCode || '';
      }

      if (userData.guardianDefinitiveWishes) {
        console.log('Estrutura completa de guardianDefinitiveWishes:', userData.guardianDefinitiveWishes);
        
        // Mapear petType - pode ter estrutura diferente
        if (userData.guardianDefinitiveWishes.petType) {
          if (typeof userData.guardianDefinitiveWishes.petType === 'object') {
            form.value.wishes.petType.species = userData.guardianDefinitiveWishes.petType.species || 'DOG';
            form.value.wishes.petType.breed = userData.guardianDefinitiveWishes.petType.breed || '';
          }
        }
        
        // Mapear petAge
        if (userData.guardianDefinitiveWishes.petAge) {
          form.value.wishes.petAge.ageBetweenStart = userData.guardianDefinitiveWishes.petAge.ageBetweenStart ?? null;
          form.value.wishes.petAge.ageBetweenEnd = userData.guardianDefinitiveWishes.petAge.ageBetweenEnd ?? null;
          form.value.wishes.petAge.monthOrYear = userData.guardianDefinitiveWishes.petAge.monthOrYear || 'MONTH';
        }
        
        // Mapear outros campos de wishes
        console.log('Dados de wishes carregados:', {
          size: userData.guardianDefinitiveWishes.size,
          temperament: userData.guardianDefinitiveWishes.temperament,
          activityLevel: userData.guardianDefinitiveWishes.activityLevel
        });
        
        form.value.wishes.size = userData.guardianDefinitiveWishes.size || 'SMALL';
        form.value.wishes.temperament = userData.guardianDefinitiveWishes.temperament || 'FRIENDLY';
        form.value.wishes.activityLevel = userData.guardianDefinitiveWishes.activityLevel || 'SEDENTARY';
        
        console.log('Form wishes após carregamento:', {
          size: form.value.wishes.size,
          temperament: form.value.wishes.temperament,
          activityLevel: form.value.wishes.activityLevel
        });
        form.value.wishes.goodWithKidsRequired = userData.guardianDefinitiveWishes.goodWithKidsRequired ?? false;
        form.value.wishes.goodWithPetsRequired = userData.guardianDefinitiveWishes.goodWithPetsRequired ?? false;
        form.value.wishes.neuteredOnly = userData.guardianDefinitiveWishes.neuteredOnly ?? false;
        form.value.wishes.vaccinatedOnly = userData.guardianDefinitiveWishes.vaccinatedOnly ?? false;
        form.value.wishes.grooming = userData.guardianDefinitiveWishes.grooming ?? false;
        form.value.wishes.leashTrainedPreferred = userData.guardianDefinitiveWishes.leashTrainedPreferred ?? false;
        form.value.wishes.apartmentFriendly = userData.guardianDefinitiveWishes.apartmentFriendly ?? false;
        form.value.wishes.litterBoxTrainedPreferred = userData.guardianDefinitiveWishes.litterBoxTrainedPreferred ?? false;
        form.value.wishes.indoorOnly = userData.guardianDefinitiveWishes.indoorOnly ?? false;
        
        // Campo acceptsSpecialNeeds sempre definido como NONE
        form.value.wishes.acceptsSpecialNeeds = 'NONE';
      }

      if (userData.guardianDefinitiveFeatures) {
        form.value.features.ownsOtherAnimals = userData.guardianDefinitiveFeatures.ownsOtherAnimals ?? false;
        form.value.features.hasBackyard = userData.guardianDefinitiveFeatures.hasBackyard ?? false;
        form.value.features.houseScreened = userData.guardianDefinitiveFeatures.houseScreened ?? false;
        form.value.features.workFromHome = userData.guardianDefinitiveFeatures.workFromHome ?? false;
        form.value.features.timeWithPet = userData.guardianDefinitiveFeatures.timeWithPet ?? 0;
        form.value.features.streetAccess = userData.guardianDefinitiveFeatures.streetAccess ?? false;
        form.value.features.hasPurchasingPowerToCastrate = userData.guardianDefinitiveFeatures.hasPurchasingPowerToCastrate ?? false;
        form.value.features.hasPurchasingPowerToVaccinate = userData.guardianDefinitiveFeatures.hasPurchasingPowerToVaccinate ?? false;
        form.value.features.hasPurchasingPowerToVeterinaryNeeds = userData.guardianDefinitiveFeatures.hasPurchasingPowerToVeterinaryNeeds ?? false;
      }
    }
    
    // Log final dos valores carregados
    console.log('Valores finais do formulário após carregamento:', {
      size: form.value.wishes.size,
      temperament: form.value.wishes.temperament,
      activityLevel: form.value.wishes.activityLevel
    });
    
    // Aguardar o próximo tick para garantir que o DOM seja atualizado
    await nextTick();
    console.log('Após nextTick - valores do formulário:', {
      size: form.value.wishes.size,
      temperament: form.value.wishes.temperament,
      activityLevel: form.value.wishes.activityLevel
    });
    
  } catch (error) {
    console.error('Erro ao carregar dados do usuário:', error);
    alert('Erro ao carregar dados do usuário. Tente novamente.');
  } finally {
    isLoading.value = false;
  }
};

const continueFromProgress = () => {
  // Função mantida para compatibilidade, mas não faz mais nada
};

watch(() => currentStep.value, (newStep, oldStep) => {
  if (oldStep && newStep > oldStep) {
    // Não salva mais progresso automaticamente
  }
}, { immediate: true }); // immediate: true para executar imediatamente

onBeforeMount(async () => {
  await loadUserData();
});

// Watcher para monitorar mudanças nos valores de wishes
watch(() => form.value.wishes, (newWishes) => {
  console.log('Wishes mudaram:', {
    size: newWishes.size,
    temperament: newWishes.temperament,
    activityLevel: newWishes.activityLevel
  });
}, { deep: true });

// Watcher para salvar o progresso automaticamente - REMOVIDO
// watch(form, (newForm, oldForm) => {
//   if (JSON.stringify(newForm) !== JSON.stringify(oldForm)) {
//     saveFormProgress();
//   }
// }, { deep: true });

</script>
