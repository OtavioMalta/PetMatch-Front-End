<template>
  <div class="flex flex-col min-h-screen overflow-x-hidden overflow-y-auto pb-24 md:pb-28">

    <HeaderComponent :show-notifications="false" />

    <!-- Pet Card -->
  <div class="flex-1 flex items-start justify-center relative px-4 pt-2 md:pt-3">
      <!-- Loading Indicator -->
      <div v-if="isLoading" class="flex flex-col items-center justify-center space-y-4">
        <div class="animate-spin rounded-full h-16 w-16 border-b-2 border-primary"></div>
        <p class="text-lg font-semibold text-gray-600">Carregando pets...</p>
        <p class="text-sm text-gray-500">Aguarde um momento</p>
      </div>
      
      <!-- Reloading Indicator -->
      <div v-else-if="isReloading" class="flex flex-col items-center justify-center space-y-4">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        <p class="text-lg font-semibold text-gray-600">Recarregando lista...</p>
        <p class="text-sm text-gray-500">Buscando novos pets</p>
      </div>
      
      <!-- Pet Card Content -->
      <div v-else-if="currentPet"
        class="relative mt-2 md:mt-3 mb-2 md:mb-3 aspect-[4/5] h-[64vh] md:h-[66vh] lg:h-[68vh] px-1 bg-transparent rounded-lg shadow-lg overflow-hidden flex flex-col items-center touch-none select-none"
        :style="cardStyle" @mousedown="startDrag" @mousemove="onDrag" @mouseup="endDrag" @mouseleave="endDrag"
        @touchstart="startDrag" @touchmove="onDrag" @touchend="endDrag" @click="nextImage">
        <!-- Progress Bars -->
        <div class="absolute top-2 left-2 right-2 flex gap-1 z-10">
          <div v-for="(image, index) in (currentPet?.info?.photos || [])" :key="index" class="flex-1 h-1 rounded-full" :class="{
            'bg-white/80': currentImageIndex > index,
            'bg-white/50': currentImageIndex === index,
            'bg-white/20': currentImageIndex < index
          }"></div>
        </div>

        <!-- Pet Image -->
  <img v-if="currentPet?.info?.photos?.length" :src="getImageUrl(currentPet.info.photos[currentImageIndex])" alt="Pet" class="w-full h-full object-cover pointer-events-none select-none" draggable="false" />

    <!-- Pet Name and Description on primary background -->
    <div class="absolute bottom-0 left-0 right-0 bg-primary p-3 rounded-t-lg">
          <div class="flex flex-row items-start justify-between">
            <div class="flex-1 pr-3">
      <h3 class="text-xl font-bold text-white mb-1">
                {{ currentPet?.name || '' }}
              </h3>
      <p v-if="currentPet?.info?.description" class="text-xs text-white/90 line-clamp-2">
                {{ currentPet.info.description }}
              </p>
            </div>
            <button
              class="border-2 rounded-2xl border-gray-400 hover:border-gray-600 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center touch-manipulation"
              @touchstart="onDetailToggle"
              @click="onDetailToggle"
              @mousedown.stop
              :class="{ 'active:scale-95': true }"
            >
              <ArrowUp class="bg-gray-600 rounded-full p-1 text-white w-6 h-6" v-if="!showDetailedPetInformations"/>
              <ArrowDown class="bg-gray-600 rounded-full p-1 text-white w-6 h-6" v-else/>
            </button>
          </div>
        </div>

        <!-- Swipe Label -->
        <div v-if="swipeLabel"
          class="absolute top-8 left-1/2 transform -translate-x-1/2 text-4xl font-bold text-white bg-black/50 px-4 py-2 rounded">
          {{ swipeLabel }}
        </div>
      </div>
      
      <!-- No Pets Message -->
      <div v-else class="flex flex-col items-center justify-center space-y-4 text-center">
        <div class="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center">
          <Heart class="w-12 h-12 text-gray-400" />
        </div>
        <h3 class="text-xl font-semibold text-gray-700">Nenhum pet encontrado</h3>
        <p class="text-gray-500">Não há pets disponíveis para adoção no momento.</p>
        <button 
          @click="reloadPets" 
          :disabled="isReloading"
          class="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white px-6 py-2 rounded-lg transition-colors"
        >
          <span v-if="isReloading">Recarregando...</span>
          <span v-else>Recarregar Lista</span>
        </button>
      </div>
    </div>

    <!-- Informações detalhadas do pet -->
  <div v-if="!isLoading && currentPet && showDetailedPetInformations" class="mx-4 mb-32 md:mb-36">
      <div class="bg-primary p-2 rounded-sm my-2">
        <h4 class="font-bold text-lg text-white">Informações básicas</h4>
  <p><span class="font-bold text-white/90">Tamanho: </span><span class="text-white/90">{{ formatSize(currentPet?.size) }}</span></p>
  <p><span class="font-bold text-white/90">Peso: </span><span class="text-white/90">{{ currentPet?.weight }} Kg</span></p>
  <p><span class="font-bold text-white/90">Gênero: </span><span class="text-white/90">{{ formatGender(currentPet?.gender) }}</span></p>
  <p><span class="font-bold text-white/90">Cor: </span><span class="text-white/90">{{ currentPet?.color }}</span></p>
      </div>

  <div class="bg-primary p-2 rounded-sm my-2">
        <h4 class="font-bold text-lg text-white">Descrição</h4>
        <p class="text-white/90">{{ currentPet?.info?.description }}</p>
      </div>

  <div class="bg-primary p-2 rounded-sm my-2">
        <h4 class="font-bold text-lg text-white">Informações Médicas e comportamentais</h4>
  <p><span class="font-bold text-white/90">Histórico médico: </span><span class="text-white/90">{{ currentPet?.info?.medicalHistory || 'Não informado' }}</span></p>
  <p><span class="font-bold text-white/90">Vacinado: </span><span class="text-white/90">{{ formatBoolean(currentPet?.info?.vaccinated) }}</span></p>
  <p><span class="font-bold text-white/90">Castrado: </span><span class="text-white/90">{{ formatBoolean(currentPet?.info?.neuteredSpayed) }}</span></p>
  <p><span class="font-bold text-white/90">Temperamento: </span><span class="text-white/90">{{ formatTemperament(currentPet?.info?.temperament) }}</span></p>
  <p><span class="font-bold text-white/90">Bom com crianças: </span><span class="text-white/90">{{ formatBoolean(currentPet?.info?.goodWithKids) }}</span></p>
  <p><span class="font-bold text-white/90">Bom com pets: </span><span class="text-white/90">{{ formatBoolean(currentPet?.info?.goodWithPets) }}</span></p>
  <p><span class="font-bold text-white/90">Nível de atividade: </span><span class="text-white/90">{{ formatActivityLevel(currentPet?.info?.activityLevel) }}</span></p>
      </div>

  <div class="bg-primary p-2 rounded-sm my-2">
        <h4 class="font-bold text-lg pb-2 text-white">Necessidades do pet</h4>
        <div class="flex flex-wrap gap-2">
          <span v-for="label in needLabels" :key="label" class="need-tag">{{ label }}</span>
        </div>
      </div>
    </div>
    
    <!-- Botões de like/dislike -->
  <div v-if="!isLoading && !isReloading && currentPet" class="buttons-container fixed left-1/2 -translate-x-1/2 bottom-12 md:bottom-16 flex justify-center gap-10 z-40">
      <button @click="dislike" class="bg-red-500 shadow-md/40 rounded-full p-4">
        <X class="text-white w-8 h-8" />
      </button>
      <button @click="like" class="bg-green-500 shadow-md/40 rounded-full p-4">
        <Heart class="text-white w-8 h-8" />
      </button>
    </div>
    <NavBarComponent :show-search="false" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onBeforeMount } from 'vue';
import { Heart, X, ArrowUp, ArrowDown } from 'lucide-vue-next';
import HeaderComponent from '@/components/HeaderComponent.vue';
import NavBarComponent from '@/components/NavBarComponent.vue';
import { loadPets } from '@/http/pet';
import type Pet from '@/http/pet';
import { useRouter } from 'vue-router';

const pets = ref<Pet[]>([]);
const isLoading = ref(true);
const isReloading = ref(false);
const hasReachedEnd = ref(false);

const showDetailedPetInformations = ref(false);
const currentPetIndex = ref(0);
const currentImageIndex = ref(0);
const swipeLabel = ref<string | null>(null);

const dragStartX = ref<number | null>(null);
const dragX = ref(0);
const isDragging = ref(false);

const currentPet = computed<Pet>(() => pets.value[currentPetIndex.value]);

const cardStyle = computed(() => ({
  transform: `translateX(${dragX.value}px) rotate(${dragX.value / 20}deg)`,
  transition: isDragging.value ? 'none' : 'transform 0.3s ease',
}));

function startDrag(event: MouseEvent | TouchEvent) {
  event.preventDefault();
  isDragging.value = true;
  dragStartX.value = 'touches' in event ? event.touches[0].clientX : event.clientX;
}

function onDrag(event: MouseEvent | TouchEvent) {
  if (!isDragging.value || dragStartX.value === null) return;
  event.preventDefault();
  const clientX = 'touches' in event ? event.touches[0].clientX : event.clientX;
  dragX.value = clientX - dragStartX.value;
}

function endDrag() {
  if (!isDragging.value) return;

  if (dragX.value > 100) {
    // Swipe right = like (send decision + animate)
    like();
  } else if (dragX.value < -100) {
    // Swipe left = dislike (send decision + animate)
    dislike();
  } else {
    resetDrag();
  }
}

function resetDrag() {
  dragX.value = 0;
  isDragging.value = false;
  dragStartX.value = null;
  swipeLabel.value = null;
}

function animateSwipe(direction: 'left' | 'right') {
  dragX.value = direction === 'right' ? 500 : -500;
  setTimeout(() => {
    nextPet();
    resetDrag();
  }, 300);
}

async function sendDecision(decision: 'INTERESTED' | 'NOT_INTERESTED') {
  const userId = localStorage.getItem('userId');
  const token = localStorage.getItem('token');
  const petId = currentPet.value?.id;
  if (!userId || !petId) {
    console.warn('userId ou petId ausente, não foi possível enviar decisão');
    return;
  }
  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'https://petmatch-back-end.onrender.com';
    const url = `${apiUrl}/v1/pet/decision?petId=${encodeURIComponent(petId)}&userId=${encodeURIComponent(userId)}&decision=${encodeURIComponent(decision)}`;
    await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: undefined
    });
    console.log('Decisão enviada:', { petId, userId, decision });
  } catch (e) {
    console.error('Erro ao enviar decisão:', e);
  }
}

async function like() {
  swipeLabel.value = 'Interessado';
  await sendDecision('INTERESTED');
  animateSwipe('right');
}

async function dislike() {
  swipeLabel.value = 'Passo';
  await sendDecision('NOT_INTERESTED');
  animateSwipe('left');
}

async function reloadPets() {
  if (isReloading.value) return;
  
  try {
    isReloading.value = true;
    console.log('🔄 Recarregando lista de pets...');
    
    const userId = localStorage.getItem('userId') || undefined;
    const newPets = await loadPets(0, userId);
    
    if (newPets && newPets.length > 0) {
      pets.value = newPets;
      currentPetIndex.value = 0;
      hasReachedEnd.value = false;
      console.log('✅ Lista de pets recarregada com sucesso:', newPets.length, 'pets');
    } else {
      console.log('⚠️ Nenhum pet encontrado após recarregamento');
      hasReachedEnd.value = true;
    }
  } catch (error) {
    console.error('❌ Erro ao recarregar pets:', error);
    hasReachedEnd.value = true;
  } finally {
    isReloading.value = false;
  }
}

function nextPet() {
  if (pets.value.length === 0) {
    console.log('Não há pets para navegar');
    return;
  }
  
  if (currentPetIndex.value < pets.value.length - 1) {
    currentPetIndex.value++;
  } else {
    // Chegou ao final da lista, recarrega
    console.log('📋 Fim da lista atingido, recarregando pets...');
    hasReachedEnd.value = true;
    reloadPets();
  }
  currentImageIndex.value = 0;
  showDetailedPetInformations.value = false;
}

function nextImage() {
  if (!currentPet.value || !currentPet.value.info?.photos) return;
  if (currentImageIndex.value < currentPet.value.info.photos.length - 1) {
    currentImageIndex.value++;
  } else {
    currentImageIndex.value = 0;
  }
}

const toggleDetailedPetInformation = () => {
  showDetailedPetInformations.value = !showDetailedPetInformations.value;
};

// Controle para evitar clique duplo (touch dispara click depois)
const ignoreNextClick = ref(false);
const onDetailToggle = (e: Event) => {
  // Previne execução dupla em dispositivos touch
  if (ignoreNextClick.value && e.type === 'click') {
    ignoreNextClick.value = false;
    return;
  }
  
  e.stopPropagation();
  e.preventDefault();
  
  // Adiciona um pequeno delay para melhorar a responsividade em mobile
  setTimeout(() => {
    toggleDetailedPetInformation();
  }, 50);
  
  if (e.type === 'touchstart') {
    ignoreNextClick.value = true;
  }
};

// Função otimizada para converter dados da imagem em URL válida
const getImageUrl = (imageData: any): string => {
  if (!imageData) return '';
  
  // Se já é uma URL válida, retorna como está
  if (typeof imageData === 'string' && (imageData.startsWith('http') || imageData.startsWith('data:'))) {
    return imageData;
  }
  
  // Se é um array de bytes, converte para base64
  if (Array.isArray(imageData)) {
    try {
      // Verifica se o array é muito grande para evitar problemas de memória
      if (imageData.length > 1000000) { // 1MB
        console.warn('Imagem muito grande, ignorando:', imageData.length);
        return '';
      }
      
      // Verifica se o array contém dados válidos
      if (imageData.length === 0) {
        console.warn('Array de imagem vazio');
        return '';
      }
      
      // Converte array de bytes para Uint8Array
      const uint8Array = new Uint8Array(imageData);
      
      // Converte para base64 usando chunking para arrays grandes
      const chunks = [];
      const chunkSize = 10000;
      for (let i = 0; i < uint8Array.length; i += chunkSize) {
        const chunk = uint8Array.slice(i, i + chunkSize);
        chunks.push(String.fromCharCode(...chunk));
      }
      const combined = chunks.join('');
      const base64 = btoa(combined);
      
      return `data:image/jpeg;base64,${base64}`;
    } catch (error) {
      console.error('Erro ao converter imagem:', error);
      return '';
    }
  }
  
  // Se é um objeto com dados da imagem
  if (typeof imageData === 'object' && imageData.data) {
    try {
      const base64 = btoa(String.fromCharCode(...imageData.data));
      return `data:image/jpeg;base64,${base64}`;
    } catch (error) {
      console.error('Erro ao converter imagem de objeto:', error);
      return '';
    }
  }
  
  // Se é uma string que parece ser dados base64 (sem prefixo)
  if (typeof imageData === 'string' && imageData.length > 100) {
    try {
      if (/^[A-Za-z0-9+/]*={0,2}$/.test(imageData)) {
        return `data:image/jpeg;base64,${imageData}`;
      }
    } catch (error) {
      console.error('Erro ao converter string base64:', error);
      return '';
    }
  }
  
  return '';
};

// Funções de formatação para traduzir valores para português
const formatBoolean = (value: boolean | undefined): string => {
  if (value === undefined || value === null) return 'Não informado';
  return value ? 'Sim' : 'Não';
};

const formatSize = (size: string | undefined): string => {
  if (!size) return 'Não informado';
  const sizeMap: Record<string, string> = {
    'SMALL': 'Pequeno',
    'MEDIUM': 'Médio',
    'LARGE': 'Grande'
  };
  return sizeMap[size] || size;
};

const formatGender = (gender: string | undefined): string => {
  if (!gender) return 'Não informado';
  const genderMap: Record<string, string> = {
    'MALE': 'Macho',
    'FEMALE': 'Fêmea'
  };
  return genderMap[gender] || gender;
};

const formatTemperament = (temperament: string | undefined): string => {
  if (!temperament) return 'Não informado';
  const temperamentMap: Record<string, string> = {
    'FRIENDLY': 'Amigável',
    'PLAYFUL': 'Brincalhão',
    'CALM': 'Calmo',
    'ENERGETIC': 'Energético',
    'SHY': 'Tímido',
    'AGGRESSIVE': 'Agressivo',
    'INDEPENDENT': 'Independente',
    'LOYAL': 'Leal',
    'CURIOUS': 'Curioso',
  'PROTECTIVE': 'Protetor',
  'AFFECTIONATE': 'Afetuoso',
  'GENTLE': 'Gentil'
  };
  return temperamentMap[temperament] || temperament;
};

const formatActivityLevel = (activityLevel: string | undefined): string => {
  if (!activityLevel) return 'Não informado';
  const activityMap: Record<string, string> = {
    'SEDENTARY': 'Sedentário',
    'LIGHT': 'Leve',
    'MODERATE': 'Moderado',
    'HIGH': 'Alto',
    'HYPERACTIVE': 'Hiperativo'
  };
  return activityMap[activityLevel] || activityLevel;
};

const formatNeedKey = (key: string): string => {
  const needMap: Record<string, string> = {
    'specialFood': 'Alimentação especial',
    'specialFeedingTime': 'Horário de alimentação especial',
    'needsBackyard': 'Quintal',
    'constantPresence': 'Presença constante',
    'houseScreened': 'Casa telada',
    'needsBeWithOtherAnimals': 'Estar com outros animais',
    'needsBeTheOnlyAnimal': 'Ser o único animal',
    'hasSpecialCare': 'Cuidados especiais',
    'haveIllnesses': 'Possui doenças',
    'needsToBeCastrated': 'Ser castrado',
    'needsSpecialVeterinaryCare': 'Cuidados veterinários especiais',
    'needsWalks': 'Passeios',
    'needsToys': 'Brinquedos',
    'grooming': 'Tosa',
    'specialCareInstructions': 'Instruções de cuidados especiais'
  };
  return needMap[key] || key;
};

const router = useRouter();

// Lista de necessidades formatadas, somente as ativas
const needLabels = computed(() => {
  const needs = (currentPet.value as any)?.needs as Record<string, any> | undefined;
  if (!needs) return [] as string[];
  return Object.entries(needs)
    .filter(([k, v]) => k !== 'id' && !!v)
    .map(([k]) => formatNeedKey(k));
});

onBeforeMount(async () => {
  try {
    isLoading.value = true;
    
    // Obtém o userId do usuário logado para filtrar seus pets
    const userId = localStorage.getItem('userId') || undefined;
    console.log('UserId do usuário logado:', userId);
    
    pets.value = await loadPets(0, userId);
    console.log('Pets carregados (filtrados por userId):', pets.value);
    
    // Debug das imagens
    if (pets.value && pets.value.length > 0) {
      const firstPet = pets.value[0];
      console.log('Primeiro pet:', firstPet);
      console.log('Fotos do primeiro pet:', firstPet.info?.photos);
      if (firstPet.info?.photos && firstPet.info.photos.length > 0) {
        console.log('Primeira foto:', firstPet.info.photos[0]);
        console.log('Tipo da primeira foto:', typeof firstPet.info.photos[0]);
        console.log('É array?', Array.isArray(firstPet.info.photos[0]));
      }
    }
  } catch (error) {
    console.error('Erro ao carregar pets:', error);
    // Se der erro 401, o router guard já deve ter redirecionado
    // Mas vamos garantir que não há pets para evitar erros de render
    pets.value = [];
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-box-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Garantir que o footer tenha a mesma largura do header */
:deep(#footer) {
  width: 100% !important;
  max-width: 100% !important;
  left: 0 !important;
  right: 0 !important;
}

/* Espaçamentos e camadas controlados pelas classes utilitárias (Tailwind) */
</style>
<style scoped>
.need-tag {
  background-color: rgba(255, 255, 255, 0.9);
  color: #1d527e;
  border-radius: 0.75rem;
  padding: 0.25rem 0.5rem;
  text-align: center;
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>