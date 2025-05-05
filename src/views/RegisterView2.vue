<template>
  <div class="flex flex-row justify-center items-center pt-3">
    <span class="text-6xl font-[chewy]"> PetMatch </span>
    <img class="w-18" src="@/assets/petmatchlogo.png" alt="Logo do PetMatch" />
  </div>
  <form class="flex flex-col items-center pt-10">
    <!-- Etapa 1 -->
    <span v-show="currentRegisterStep === 1" class="flex flex-col gap-3 items-center">
      <Input class="h-11 w-2xs" v-model="form.customer.name" placeholder="Nome" />
      <Input class="h-11 w-2xs" type="email" v-model="form.customer.email" placeholder="E-mail" />
      <Input class="h-11 w-2xs" type="tel" v-model="form.customerInfo.phone" placeholder="Telefone" />
      <Input class="h-11 w-2xs" v-model="form.customerInfo.cpf" placeholder="CPF" />
      <Input class="h-11 w-2xs" type="password" v-model="form.customer.password" placeholder="Senha" />
      <Input class="h-11 w-2xs" type="password" placeholder="Confirme a senha" />
    </span>

    <!-- Etapa 2 -->
    <span v-show="currentRegisterStep === 2" class="flex flex-col gap-3 items-center">
      <Input class="h-11 w-2xs" v-model="form.address.street" placeholder="Rua" />
      <Input class="h-11 w-2xs" type="number" v-model="form.address.number" placeholder="Número" />
      <div class="flex flex-row gap-2 items-center">
        <Checkbox v-model:checked="form.address.isApartment" id="isApartment" />
        <label for="isApartment">É apartamento?</label>
      </div>
      <Input v-if="form.address.isApartment" class="h-11 w-2xs" v-model="form.address.apartmentNumber"
        placeholder="Nº do Apartamento" />
      <Input v-if="form.address.isApartment" class="h-11 w-2xs" v-model="form.address.apartmentBlock"
        placeholder="Bloco" />
      <Input class="h-11 w-2xs" v-model="form.address.neighborhood" placeholder="Bairro" />
      <Input class="h-11 w-2xs" v-model="form.address.city" placeholder="Cidade" />
      <Input class="h-11 w-2xs" v-model="form.address.state" placeholder="Estado" />
      <Input class="h-11 w-2xs" v-model="form.address.zipCode" placeholder="CEP" />
    </span>

    <!-- Etapa 3 -->
    <span v-show="currentRegisterStep === 3" class="flex flex-col gap-3 items-center">
      <Input class="h-11 w-2xs" v-model="form.wishes.petType.species" placeholder="Espécie" />
      <Input class="h-11 w-2xs" v-model="form.wishes.petType.breed" placeholder="Raça" />
      <div class="flex gap-2">
        <Input class="h-11 w-xs" type="number" v-model="form.wishes.petAge.ageBetweenStart"
          placeholder="Idade mínima" />
        <Input class="h-11 w-xs" type="number" v-model="form.wishes.petAge.ageBetweenEnd" placeholder="Idade máxima" />
      </div>
      <Input class="h-11 w-2xs" v-model="form.wishes.size" placeholder="Tamanho" />
      <Input class="h-11 w-2xs" v-model="form.wishes.temperament" placeholder="Temperamento" />
      <Input class="h-11 w-2xs" v-model="form.wishes.activityLevel" placeholder="Nível de atividade" />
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
      <Textarea class="w-70 h-32" placeholder="Necessidades especiais" v-model="form.wishes.acceptsSpecialNeeds" />
    </span>

    <!-- Etapa 4 -->
    <span v-show="currentRegisterStep === 4" class="flex flex-col gap-3 items-center">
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
      <label>Horas disponíveis por dia</label>
      <Input class="h-11 w-2xs" type="number" v-model="form.features.timeWithPet"
        placeholder="Horas disponíveis por dia" />
    </span>
    <div class="flex flex-row gap-5 pt-5">
      <Button class="h-12" :hidden="currentRegisterStep === 1" @click.prevent="goToPreviousStep()" variant="secondary">Anterior</Button>
      <Button class="w-40 h-12" @click.prevent="(currentRegisterStep !== 4) ? goToNextStep() : registerCustomer()">
        {{ (currentRegisterStep === 4) ? "Finalizar Cadastro" : "Próximo" }}
      </Button>
    </div>
    <div class="py-5">
      Já possui uma conta?
      <span class="text-blue-500" @click="() => router.push('/login')">Entrar</span>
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
import type { CustomerDTO } from "@/http/customer";
import CheckboxField from "@/components/CheckboxField.vue";

const router = useRouter();
const { getters } = useStore();

const currentRegisterStep = ref<1 | 2 | 3 | 4>(1);

const form = reactive<CustomerDTO>({
  customer: { name: "", email: "", password: "" },
  customerInfo: { cpf: "", phone: "", biography: "", photo: null },
  address: {
    street: "", number: 0, isApartment: false,
    apartmentNumber: "", apartmentBlock: "",
    neighborhood: "", city: "", state: "", zipCode: ""
  },
  wishes: {
    petType: { species: "", breed: "" },
    petAge: { ageBetweenStart: 0, ageBetweenEnd: 0 },
    size: "", temperament: "", activityLevel: "",
    goodWithKidsRequired: false, goodWithPetsRequired: false,
    neuteredOnly: false, vaccinatedOnly: false, grooming: false,
    acceptsSpecialNeeds: "", leashTrainedPreferred: false,
    apartmentFriendly: false, litterBoxTrainedPreferred: false,
    indoorOnly: false
  },
  features: {
    ownsOtherAnimals: false, hasBackyard: false, houseScreened: false,
    workFromHome: false, timeWithPet: 0, streetAccess: false,
    hasPurchasingPowerToCastrate: false,
    hasPurchasingPowerToVaccinate: false,
    hasPurchasingPowerToVeterinaryNeeds: false
  }
});

const validateStep = (): boolean => {
  return true;
  switch (currentRegisterStep.value) {
    case 1:
      return !!form.customer.name && !!form.customer.email && !!form.customer.password;
    case 2:
      return !!form.address.street && !!form.address.city && !!form.address.state;
    case 3:
      return !!form.wishes.petType.species && !!form.wishes.petAge.ageBetweenEnd;
    case 4:
      return form.features.timeWithPet > 0;
    default:
      return false;
  }
};

const goToPreviousStep = () => {
  if (currentRegisterStep.value > 1) {
    currentRegisterStep.value--;
  }
};

const goToNextStep = () => {
  if (validateStep() && currentRegisterStep.value < 4) {
    currentRegisterStep.value++;
  }
};

const collectCustomerData = (): CustomerDTO => {
  return JSON.parse(JSON.stringify(form));
};

const registerCustomer = async () => {
  const data = collectCustomerData();
  console.log("CustomerDTO:", data);
  await router.push("/home");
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
