<template>
  <div class="flex flex-col h-full">

    <HeaderComponent :show-notifications="false" />

    <!-- Pet Card -->
    <div class="flex-1 flex items-center justify-center relative">
      <div v-if="currentPet"
        class="relative w-full max-w-full h-120 px-1 bg-white rounded-lg shadow-lg overflow-hidden flex flex-col items-center touch-none"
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
        <img v-if="currentPet?.info?.photos?.length" :src="currentPet.info.photos[currentImageIndex]" alt="Pet" class="w-full h-full object-cover" />

        <!-- Pet Name and show more pet information button-->
        <div class="absolute bottom-5 left-0 right-0 text-white text-2xl font-bold text-center">
          <div class="flex flex-row items-center justify-between px-5">
            <span class="text-gray-300">
              {{ currentPet?.name || '' }}
            </span>
            <button class="border-2 rounded-2xl border-white" @click="() => toggleDetailedPetInformation()">
              <ArrowUp class="bg-gray-600 rounded-full p-1" v-if="!showDetailedPetInformations"/>
              <ArrowDown class="bg-gray-600 rounded-full p-1" v-else/>
            </button>
          </div>
        </div>

        <!-- Swipe Label -->
        <div v-if="swipeLabel"
          class="absolute top-10 left-1/2 transform -translate-x-1/2 text-5xl font-bold text-white bg-black/50 px-4 py-2 rounded">
          {{ swipeLabel }}
        </div>
      </div>
    </div>

    <div :hidden="!showDetailedPetInformations" class="m-2">
      <div v-if="currentPet" class="bg-primary/20 p-2 rounded-sm my-3">
        <h4 class="font-bold text-lg">Informações básicas</h4>
        <p><span class="font-bold">Tamanho: </span>{{ currentPet?.size }}</p>
        <p><span class="font-bold">Peso: </span>{{ currentPet?.weight }} Kg</p>
        <p><span class="font-bold">Gênero: </span>{{ currentPet?.gender }}</p>
        <p><span class="font-bold">Cor: </span>{{ currentPet?.color }}</p>
      </div>

      <div v-if="currentPet" class="bg-primary/20 p-2 rounded-sm my-3">
        <h4 class="font-bold text-lg">Descrição</h4>
        <p>{{ currentPet?.info?.description }}</p>
      </div>

      <div v-if="currentPet" class="bg-primary/20 p-2 rounded-sm my-3">
        <h4 class="font-bold text-lg">Informações Médicas e comportamentais</h4>
        <p><span class="font-bold">Histórico médico: </span>{{ currentPet?.info?.medicalHistory }}</p>
        <p><span class="font-bold">Vacinado: </span>{{ currentPet?.info?.vaccinated }}</p>
        <p><span class="font-bold">Castrado: </span>{{ currentPet?.info?.neuteredSpayed }}</p>
        <p><span class="font-bold">Temperamento: </span>{{ currentPet?.info?.temperament }}</p>
        <p><span class="font-bold">Bom com crianças: </span>{{ currentPet?.info?.goodWithKids }}</p>
        <p><span class="font-bold">Bom com pets: </span>{{ currentPet?.info?.goodWithPets }}</p>
        <p><span class="font-bold">Nível de atividade: </span>{{ currentPet?.info?.activityLevel }}</p>
      </div>

      <div v-if="currentPet" class="bg-primary/20 p-2 rounded-sm my-3">
        <h4 class="font-bold text-lg pb-2">Necessidades do pet</h4>
        <div class="flex flex-wrap gap-2">
          <span v-for="(value, key) in (currentPet?.needs || {})">
            <span class="bg-cyan-700 text-white px-5 py-1 rounded-xl" v-if="value"> {{ key }}</span>
          </span>
        </div>
      </div>
    </div>
    <!-- Buttons -->
    <div class="flex sticky justify-center gap-10 pt-1 pb-2">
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
  isDragging.value = true;
  dragStartX.value = 'touches' in event ? event.touches[0].clientX : event.clientX;
}

function onDrag(event: MouseEvent | TouchEvent) {
  if (!isDragging.value || dragStartX.value === null) return;
  const clientX = 'touches' in event ? event.touches[0].clientX : event.clientX;
  dragX.value = clientX - dragStartX.value;
}

function endDrag() {
  if (!isDragging.value) return;

  if (dragX.value > 100) {
    swipeLabel.value = 'Interessado';
    animateSwipe('right');
  } else if (dragX.value < -100) {
    swipeLabel.value = 'Passo';
    animateSwipe('left');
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

function like() {
  swipeLabel.value = 'Interessado';
  animateSwipe('right');
}

function dislike() {
  swipeLabel.value = 'Passo';
  animateSwipe('left');
}

function nextPet() {
  if (currentPetIndex.value < pets.value.length - 1) {
    currentPetIndex.value++;
  } else {
    currentPetIndex.value = 0;
  }
  currentImageIndex.value = 0;
  showDetailedPetInformations.value = false;
}

function nextImage() {
  if (!currentPet.value) return;
  if (currentImageIndex.value < currentPet.value.info.photos.length - 1) {
    currentImageIndex.value++;
  } else {
    currentImageIndex.value = 0;
  }
}

const toggleDetailedPetInformation = () => {
  showDetailedPetInformations.value = !showDetailedPetInformations.value;
};

const router = useRouter();

onBeforeMount(async () => {
  // Verificar token antes de qualquer coisa
  const token = localStorage.getItem('token');
  if (!token) {
    console.log('No token found, redirecting to login');
    router.push('/login');
    return;
  }

  try {
    pets.value = await loadPets();
    console.log(pets.value);
  } catch (error) {
    console.error('Erro ao carregar pets:', error);
    // Se der erro 401, o router guard já deve ter redirecionado
    // Mas vamos garantir que não há pets para evitar erros de render
    pets.value = [];
  }
});
</script>