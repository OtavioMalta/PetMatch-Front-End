<template>
  <div class="flex flex-col h-full">
    <!-- Header -->
    <div class="flex justify-between items-center py-2 px-3">
      <div class="flex flex-row items-center">
        <p class="text-3xl font-[chewy]">PetMatch</p>
        <img src="@/assets/petmatchlogo.png" alt="PetMatch" class="h-8" />
      </div>
      <Bell class="h-6 w-6 text-blue-500" />
    </div>

    <!-- Pet Card -->
    <div class="flex-1 flex items-center justify-center relative">
      <div
        v-if="currentPet"
        class="relative w-full max-w-full h-120 px-1 bg-white rounded-lg shadow-lg overflow-hidden flex flex-col items-center touch-none"
        :style="cardStyle"
        @mousedown="startDrag"
        @mousemove="onDrag"
        @mouseup="endDrag"
        @mouseleave="endDrag"
        @touchstart="startDrag"
        @touchmove="onDrag"
        @touchend="endDrag"
        @click="nextImage"
      >
        <!-- Progress Bars -->
        <div class="absolute top-2 left-2 right-2 flex gap-1 z-10">
          <div
            v-for="(image, index) in currentPet.images"
            :key="index"
            class="flex-1 h-1 rounded-full"
            :class="{
              'bg-white/80': currentImageIndex > index,
              'bg-white/50': currentImageIndex === index,
              'bg-white/20': currentImageIndex < index
            }"
          ></div>
        </div>

        <!-- Pet Image -->
        <img
          :src="currentPet.images[currentImageIndex]"
          alt="Pet"
          class="w-full h-full object-cover"
        />

        <!-- Pet Name and show more pet information button-->
        <div class="absolute bottom-5 left-0 right-0 text-white text-2xl font-bold text-center">
          <div class="flex flex-row items-center justify-between px-5">
            {{ currentPet.name }}
            <button class="border-2 rounded-2xl border-white">
              <ArrowUp class="bg-gray-600 rounded-full p-1"/>
            </button>
          </div> 
        </div>

        <!-- Swipe Label -->
        <div
          v-if="swipeLabel"
          class="absolute top-10 left-1/2 transform -translate-x-1/2 text-5xl font-bold text-white bg-black/50 px-4 py-2 rounded"
        >
          {{ swipeLabel }}
        </div>
      </div>
    </div>

    <!-- Buttons -->
    <div class="flex justify-center gap-10 py-1">
      <button @click="dislike" class="bg-red-500 shadow-md/40 rounded-full p-4">
        <X class="text-white w-8 h-8" />
      </button>
      <button @click="like" class="bg-green-500 shadow-md/40 rounded-full p-4">
        <Heart class="text-white w-8 h-8" />
      </button>
    </div>

    <!-- Bottom Navigation -->
    <div class="flex justify-around p-4 border-t">
      <PawPrint class="h-6 w-6 text-blue-500" />
      <Search class="h-6 w-6 text-gray-400" />
      <MessageSquare class="h-6 w-6 text-gray-400" />
      <User class="h-6 w-6 text-gray-400" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { Bell, Heart, X, PawPrint, Search, MessageSquare, User, ArrowUp } from 'lucide-vue-next';
import Button from '@/components/ui/button/Button.vue';

const pets = ref([
  {
    name: 'Corginho da Massa',
    images: [
      '/public/corgi1.jpg',
      '/public/corgi2.jpeg',
      '/public/corgi3.jpeg',
    ],
  },
  {
    name: 'Terrier o Terrível',
    images: [
      '/public/terrier1.jpg',
      '/public/terrier2.jpg',
    ],
  },
  {
    name: 'Petz',
    images: [
      '/public/petz-ad.jpg'
    ]
  },
  {
    name: 'Chico Caramelo',
    images: [
      '/public/caramelo1.jpeg',
      '/public/caramelo2.jpg',
      '/public/caramelo3.jpeg',
    ],
  },
]);

const currentPetIndex = ref(0);
const currentImageIndex = ref(0);
const swipeLabel = ref<string | null>(null);

const dragStartX = ref<number | null>(null);
const dragX = ref(0);
const isDragging = ref(false);

const currentPet = computed(() => pets.value[currentPetIndex.value]);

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
}

function nextImage() {
  if (!currentPet.value) return;
  if (currentImageIndex.value < currentPet.value.images.length - 1) {
    currentImageIndex.value++;
  } else {
    currentImageIndex.value = 0;
  }
}
</script>

<style scoped>
/* nenhuma animação extra necessária */
</style>
