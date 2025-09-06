<template>
  <HeaderComponent />
  <div class="flex flex-col items-center w-full min-h-screen bg-gray-50">
    <div v-if="isLoading" class="flex flex-col items-center justify-center py-8">
      <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mb-2"></div>
      <span class="text-sm text-muted-foreground">Carregando detalhes do match...</span>
    </div>
    <div v-else-if="!matchDetail" class="text-center text-muted-foreground py-8">
      Não foi possível carregar os detalhes do match.
    </div>
    <div v-else class="w-full max-w-2xl flex flex-col gap-6 mt-4 mb-4 px-4 py-4 bg-white rounded-lg shadow-md">
      <h2 class="text-2xl font-bold mb-2">Pet: {{ matchDetail.name }}</h2>
      <div class="flex gap-3 flex-wrap mb-2">
  <img v-for="(photo, idx) in matchDetail.photos" :key="idx" :src="getImageUrl(photo)" alt="Foto do pet" class="w-20 h-20 rounded-full object-cover" />
      </div>
      <div class="grid grid-cols-1 gap-2">
        <div><strong>Espécie:</strong> {{ speciesMap[matchDetail.type.species] || matchDetail.type.species }}</div>
        <div><strong>Raça:</strong> {{ matchDetail.type.breed }}</div>
        <div><strong>Tamanho:</strong> {{ sizeMap[matchDetail.size] || matchDetail.size }}</div>
        <div><strong>Peso:</strong> {{ matchDetail.weight }} kg</div>
        <div><strong>Idade:</strong> {{ matchDetail.age.ageBetweenStart }} - {{ matchDetail.age.ageBetweenEnd }} {{ matchDetail.age.monthOrYear === 'YEAR' ? 'anos' : 'meses' }}</div>
        <div><strong>Cor:</strong> {{ matchDetail.color }}</div>
        <div><strong>Sexo:</strong> {{ genderMap[matchDetail.gender] || matchDetail.gender }}</div>
        <div><strong>Compatibilidade:</strong> {{ matchDetail.compatibility }}</div>
        <div><strong>Descrição:</strong> {{ matchDetail.info.description }}</div>
      </div>
      <h3 class="text-xl font-bold mt-6 mb-2">Tutor Temporário</h3>
      <div class="flex gap-3 items-center">
        <img :src="getImageUrl(matchDetail.guardianTemporary.photo)" alt="Foto do tutor" class="w-16 h-16 rounded-full object-cover" />
        <div>
          <div class="font-semibold">{{ matchDetail.guardianTemporary.name }}</div>
          <div class="text-sm text-muted-foreground">{{ matchDetail.guardianTemporary.bio }}</div>
          <div class="text-sm text-muted-foreground">{{ matchDetail.guardianTemporary.phone }}</div>
        </div>
      </div>
    </div>
  </div>
  <NavBarComponent />
</template>

<script setup lang="ts">
import HeaderComponent from '@/components/HeaderComponent.vue';
import NavBarComponent from '@/components/NavBarComponent.vue';
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { fetchMatchDetail, type MatchDetail } from '@/http/matchDetail';

const speciesMap: Record<string, string> = {
  DOG: 'Cachorro',
  CAT: 'Gato',
  BIRD: 'Pássaro',
  RABBIT: 'Coelho',
  HAMSTER: 'Hamster',
  FISH: 'Peixe',
  OTHER: 'Outro',
};
const sizeMap: Record<string, string> = {
  SMALL: 'Pequeno',
  MEDIUM: 'Médio',
  LARGE: 'Grande',
};
const genderMap: Record<string, string> = {
  MALE: 'Macho',
  FEMALE: 'Fêmea',
};

const route = useRoute();
const matchDetail = ref<MatchDetail | null>(null);
const isLoading = ref(true);

function getImageUrl(img: any) {
  if (!img) return '';
  if (typeof img === 'string') {
    if (img.startsWith('http') || img.startsWith('data:')) return img;
    return 'data:image/jpeg;base64,' + img;
  }
  if (Array.isArray(img)) {
    const uint8 = new Uint8Array(img);
    let binary = '';
    for (let i = 0; i < uint8.length; i++) {
      binary += String.fromCharCode(uint8[i]);
    }
    const base64 = btoa(binary);
    return 'data:image/jpeg;base64,' + base64;
  }
  return '';
}

async function loadMatchDetail() {
  const matchId = route.params.matchId as string;
  if (!matchId) return;
  try {
    matchDetail.value = await fetchMatchDetail(matchId);
  } catch (e) {
    matchDetail.value = null;
  }
  isLoading.value = false;
}

onMounted(loadMatchDetail);
</script>
