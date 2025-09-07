<template>
  <HeaderComponent />
  <div class="flex flex-col h-full" style="padding-bottom: 120px;">
    <div class="flex flex-row items-center justify-between px-3">
      <h2 class="text-2xl font-bold my-3">Detalhes do Match</h2>
      <div class="flex items-center gap-3">
        <div class="p-2 bg-gray-500 rounded-lg cursor-pointer hover:bg-gray-600 transition-colors" @click="goBack" title="Voltar">
          <ArrowLeft class="h-5 w-5 text-white" />
        </div>
      </div>
    </div>
    
    <div v-if="isLoading" class="flex flex-col items-center justify-center py-8">
      <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mb-2"></div>
      <span class="text-sm text-muted-foreground">Carregando detalhes do match...</span>
    </div>
    
    <div v-else-if="!matchDetail" class="text-center text-muted-foreground py-8">
      Não foi possível carregar os detalhes do match.
    </div>
    
    <div v-else class="flex flex-col gap-4 text-base text-foreground mx-5 flex-1 overflow-y-auto">
      <div class="flex flex-col gap-2 py-2">
        <div class="flex gap-2 flex-wrap">
          <img v-for="(photo, idx) in matchDetail.photos" :key="idx" :src="getImageUrl(photo)" alt="Foto do pet" class="w-20 h-20 rounded-full object-cover" />
        </div>
        <div>
          <p class="text-xl font-semibold">{{ matchDetail.name || '-' }}</p>
          <p class="text-sm text-muted-foreground">{{ matchDetail.type?.species ? (speciesMap[matchDetail.type.species] ?? matchDetail.type.species) : '-' }} - {{ matchDetail.type?.breed || '-' }}</p>
        </div>
      </div>
      
      <div class="grid grid-cols-1 gap-3">
        <div>
          <p class="font-medium">Descrição</p>
          <p class="text-sm">{{ matchDetail.info?.description || '-' }}</p>
        </div>
        <div>
          <p class="font-medium">Espécie</p>
          <p class="text-sm">{{ matchDetail.type?.species ? (speciesMap[matchDetail.type.species] ?? matchDetail.type.species) : '-' }}</p>
        </div>
        <div>
          <p class="font-medium">Raça</p>
          <p class="text-sm">{{ matchDetail.type?.breed || '-' }}</p>
        </div>
        <div>
          <p class="font-medium">Tamanho</p>
          <p class="text-sm">{{ matchDetail.size ? (sizeMap[matchDetail.size] ?? matchDetail.size) : '-' }}</p>
        </div>
        <div>
          <p class="font-medium">Peso</p>
          <p class="text-sm">{{ matchDetail.weight || '-' }} kg</p>
        </div>
        <div>
          <p class="font-medium">Idade</p>
          <p class="text-sm">{{ matchDetail.age?.ageBetweenStart || '-' }} - {{ matchDetail.age?.ageBetweenEnd || '-' }} {{ matchDetail.age && 'monthOrYear' in matchDetail.age && matchDetail.age.monthOrYear === 'YEAR' ? 'anos' : 'meses' }}</p>
        </div>
        <div>
          <p class="font-medium">Cor</p>
          <p class="text-sm">{{ matchDetail.color || '-' }}</p>
        </div>
        <div>
          <p class="font-medium">Sexo</p>
          <p class="text-sm">{{ matchDetail.gender ? (genderMap[matchDetail.gender as string] ?? matchDetail.gender) : '-' }}</p>
        </div>
        <div>
          <p class="font-medium">Compatibilidade</p>
          <p class="text-sm">{{ matchDetail.compatibility || '-' }}</p>
        </div>
      </div>
      
      <div class="px-0 py-3">
        <h3 class="text-xl font-bold mb-3">Tutor Temporário</h3>
        <div class="bg-primary text-white rounded-lg p-4 flex flex-col gap-2">
          <div class="flex gap-3">
            <img :src="getImageUrl(matchDetail.guardianTemporary?.photo)" alt="Foto do tutor" class="w-16 h-16 rounded-full object-cover ring-2 ring-white/70" />
            <div class="flex-1 flex flex-col justify-center">
              <p class="text-lg font-semibold">{{ matchDetail.guardianTemporary?.name || '-' }}</p>
              <p class="text-sm text-white/90">{{ matchDetail.guardianTemporary?.bio || '-' }}</p>
              <div class="mt-1 flex items-center gap-2">
                <button
                  class="p-2 rounded-lg bg-white text-primary hover:bg-white/90 disabled:opacity-50 disabled:pointer-events-none"
                  :disabled="!hasPhone"
                  @click="callGuardian"
                  title="Ligar"
                  aria-label="Ligar para o tutor"
                >
                  <Phone class="h-4 w-4" />
                </button>
                <a
                  v-if="hasPhone"
                  class="text-sm text-white hover:underline select-text break-all"
                  :href="`tel:${sanitizedPhone}`"
                >
                  {{ matchDetail.guardianTemporary?.phone }}
                </a>
                <span v-else class="text-sm text-white/70">-</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <NavBarComponent />
</template>

<script setup lang="ts">
import HeaderComponent from '@/components/HeaderComponent.vue';
import NavBarComponent from '@/components/NavBarComponent.vue';
import { ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ArrowLeft, Phone } from 'lucide-vue-next';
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
const router = useRouter();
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

const goBack = () => {
  router.go(-1); // Volta para a página anterior
};

onMounted(loadMatchDetail);

// Phone helpers
const hasPhone = computed(() => !!matchDetail.value?.guardianTemporary?.phone);
const sanitizedPhone = computed(() => {
  const raw = matchDetail.value?.guardianTemporary?.phone || '';
  return raw.replace(/[^\d+]/g, '');
});

function callGuardian() {
  if (!hasPhone.value) return;
  const tel = `tel:${sanitizedPhone.value}`;
  window.location.href = tel;
}
</script>
