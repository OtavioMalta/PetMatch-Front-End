<template>
  <HeaderComponent />
  <div class="flex flex-col h-full">
    <div class="flex flex-row items-center justify-between px-3">
      <h2 class="text-2xl font-bold my-3">Detalhes do Pet</h2>
      <div class="flex items-center gap-3">
        <div class="p-2 bg-blue-500 rounded-lg cursor-pointer hover:bg-blue-600 transition-colors" @click="editPet" title="Editar pet">
          <Edit class="h-5 w-5 text-white" />
        </div>
        <div class="p-2 bg-red-500 rounded-lg cursor-pointer hover:bg-red-600 transition-colors" @click="deletePet" title="Excluir pet">
          <Trash2 class="h-5 w-5 text-white" />
        </div>
        <div class="p-2 bg-gray-500 rounded-lg cursor-pointer hover:bg-gray-600 transition-colors" @click="goBack" title="Voltar">
          <ArrowLeft class="h-5 w-5 text-white" />
        </div>
      </div>
    </div>
  <div class="flex flex-col gap-4 text-base text-foreground mx-5 flex-1">
      <div class="flex flex-col gap-2 py-2">
        <div class="flex gap-2 flex-wrap">
          <img v-for="(photo, idx) in pet?.photos ?? []" :key="idx" :src="getImageUrl(photo)" alt="Foto do pet" class="w-20 h-20 rounded-full object-cover" />
        </div>
        <div>
          <p class="text-xl font-semibold">{{ pet?.name || '-' }}</p>
          <p class="text-sm text-muted-foreground">{{ pet?.type?.species || '-' }} - {{ pet?.type?.breed || '-' }}</p>
        </div>
      </div>
      <div class="grid grid-cols-1 gap-3">
        <div>
          <p class="font-medium">Descrição</p>
          <p class="text-sm">{{ pet?.info?.description || '-' }}</p>
        </div>
  <!-- Id removido -->
        <div>
          <p class="font-medium">Espécie</p>
          <p class="text-sm">{{ pet?.type?.species || '-' }}</p>
        </div>
        <div>
          <p class="font-medium">Raça</p>
          <p class="text-sm">{{ pet?.type?.breed || '-' }}</p>
        </div>
        <div>
            <p class="font-medium">Tamanho</p>
            <p class="text-sm">{{ pet?.size ? (sizeMap[pet.size] ?? pet.size) : '-' }}</p>
            </div>
        <div>
          <p class="font-medium">Peso</p>
          <p class="text-sm">{{ pet?.weight || '-' }} kg</p>
        </div>
        <div>
          <p class="font-medium">Idade</p>
          <p class="text-sm">{{ pet?.age?.ageBetweenStart || '-' }} - {{ pet?.age?.ageBetweenEnd || '-' }} {{ pet?.age && 'monthOrYear' in pet.age && pet.age.monthOrYear === 'YEAR' ? 'anos' : 'meses' }}</p>
        </div>
        <div>
          <p class="font-medium">Cor</p>
          <p class="text-sm">{{ pet?.color || '-' }}</p>
        </div>
        <div>
          <p class="font-medium">Sexo</p>
          <p class="text-sm">{{ pet?.gender ? (genderMap[pet.gender as string] ?? pet.gender) : '-' }}</p>
        </div>
        <div>
          <p class="font-medium">Temperamento</p>
          <p class="text-sm">{{ pet?.info?.temperament ? (temperamentMap[pet.info.temperament as string] ?? pet.info.temperament) : '-' }}</p>
        </div>
  <!-- Status de adoção removido -->
        <div>
          <p class="font-medium">Cuidados especiais</p>
          <p class="text-sm">{{ pet?.needs?.specialCareInstructions || '-' }}</p>
        </div>
        <div>
          <p class="font-medium">Necessidades</p>
          <p class="text-sm">
            <span v-for="(val, key) in pet?.needs ?? {}" :key="key">
              <span v-if="typeof val === 'boolean' && val">{{ needsMap[key] || key }}, </span>
            </span>
          </p>
        </div>
        <div>
          <p class="font-medium">Histórico médico</p>
          <p class="text-sm">{{ pet?.info?.medicalHistory || '-' }}</p>
        </div>
        <div>
          <p class="font-medium">Condições</p>
          <p class="text-sm">{{ pet?.info?.conditions?.join(', ') || '-' }}</p>
        </div>
        <div>
          <p class="font-medium">Especialidades</p>
          <p class="text-sm">{{ pet?.specialNeeds?.join(', ') || '-' }}</p>
        </div>
  <!-- Matches removido devido à tipagem do Pet. Adicione novamente se o campo for incluído na interface. -->
      </div>
    </div>
  </div>
  <NavBarComponent />
</template>

<script setup lang="ts">
const sizeMap: Record<string, string> = {
  SMALL: 'Pequeno',
  MEDIUM: 'Médio',
  LARGE: 'Grande'
};
import HeaderComponent from '@/components/HeaderComponent.vue';
import NavBarComponent from '@/components/NavBarComponent.vue';
import { useRouter, useRoute } from 'vue-router';
import { ref, onMounted } from 'vue';
import { Edit, Trash2, ArrowLeft } from 'lucide-vue-next';
import type Pet from '@/http/pet';
// Função para buscar detalhes do pet
// Traduções para enums
const temperamentMap: Record<string, string> = {
  DOCILE: 'Dócil',
  AGGRESSIVE: 'Agressivo',
  PLAYFUL: 'Brincalhão',
  SHY: 'Tímido',
  PROTECTIVE: 'Protetor',
  INDEPENDENT: 'Independente',
  CURIOUS: 'Curioso',
};
const genderMap: Record<string, string> = {
  MALE: 'Macho',
  FEMALE: 'Fêmea',
};
const needsMap: Record<string, string> = {
  needsMedication: 'Precisa de medicação',
  needsSpecialDiet: 'Dieta especial',
  needsPhysicalTherapy: 'Fisioterapia',
  needsWheelchair: 'Cadeira de rodas',
  needsFrequentVet: 'Visitas frequentes ao veterinário',
  needsSpecialCare: 'Cuidados especiais',
  needsVaccination: 'Vacinação',
  needsGrooming: 'Necessita de tosa',
  needsTraining: 'Necessita de treinamento',
  needsBackyard: 'Precisa de quintal',
  needsWalks: 'Precisa de passeios',
  needsToys: 'Precisa de brinquedos',
  grooming: 'Necessita de tosa',
};

const router = useRouter();
const route = useRoute();
const pet = ref<Pet | null>(null);

const getImageUrl = (img: any) => {
  if (!img) return '';
  if (typeof img === 'string') {
    if (img.startsWith('http') || img.startsWith('data:')) return img;
    // Se for base64 sem prefixo
    return 'data:image/jpeg;base64,' + img;
  }
  // Se for array de bytes
  if (Array.isArray(img)) {
    // Converte array de bytes para base64
    const uint8 = new Uint8Array(img);
    let binary = '';
    for (let i = 0; i < uint8.length; i++) {
      binary += String.fromCharCode(uint8[i]);
    }
    const base64 = btoa(binary);
    return 'data:image/jpeg;base64,' + base64;
  }
  return '';
};

const fetchPet = async () => {
  const petId = route.params.petId as string;
  if (!petId) return;
  const token = localStorage.getItem('token');
  const url = `${import.meta.env.VITE_API_URL || 'https://petmatch-back-end.onrender.com'}/v1/pet/detail/${petId}`;
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!response.ok) return;
  const data = await response.json();
  pet.value = data;
};

onMounted(fetchPet);

const editPet = async () => {
  router.push({ name: 'edit-pet', params: { petId: pet.value?.id } });
};

const deletePet = async () => {
  if (!pet.value?.id) return;
  const confirmed = confirm('Tem certeza que deseja excluir este pet?');
  if (!confirmed) return;
  const token = localStorage.getItem('token');
  const url = `${import.meta.env.VITE_API_URL || 'https://petmatch-back-end.onrender.com'}/v1/pet/delete/${pet.value.id}`;
  const response = await fetch(url, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  if (response.ok) {
    alert('Pet excluído com sucesso!');
    router.push('/profile');
  } else {
    alert('Erro ao excluir pet.');
  }
};

const goBack = () => {
  router.push('/profile');
};
</script>
