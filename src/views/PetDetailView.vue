<template>
  <HeaderComponent />
  <div class="flex flex-col h-full" style="padding-bottom: 120px;">
    <!-- ...existing code... -->
  </div>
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

    <!-- Loading indicator for pet details -->
    <div v-if="isLoading" class="flex flex-col items-center justify-center py-8">
      <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mb-2"></div>
      <span class="text-sm text-muted-foreground">Carregando detalhes do pet...</span>
    </div>

    <div v-else class="flex flex-col gap-4 text-base text-foreground mx-5 flex-1 overflow-y-auto">
      <!-- ...existing code... -->
      <div class="flex flex-col gap-2 py-2">
        <div class="flex gap-2 flex-wrap">
          <img v-for="(photo, idx) in pet?.info?.photos ?? []" :key="idx" :src="getImageUrl(photo)" alt="Foto do pet" class="w-20 h-20 rounded-full object-cover" />
        </div>
        <div>
          <p class="text-xl font-semibold">{{ pet?.name || '-' }}</p>
          <p class="text-sm text-muted-foreground">{{ pet?.type?.species ? (speciesMap[pet.type.species] ?? pet.type.species) : '-' }} - {{ pet?.type?.breed || '-' }}</p>
        </div>
      </div>
      <div class="grid grid-cols-1 gap-3">
        <div>
          <p class="font-medium">Descrição</p>
          <p class="text-sm">{{ pet?.info?.description || '-' }}</p>
        </div>
        <!-- ...existing code... -->
        <div>
          <p class="font-medium">Espécie</p>
          <p class="text-sm">{{ pet?.type?.species ? (speciesMap[pet.type.species] ?? pet.type.species) : '-' }}</p>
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
        <!-- ...existing code... -->
        <div>
          <p class="font-medium">Cuidados especiais</p>
          <p class="text-sm">{{ pet?.needs?.specialCareInstructions || '-' }}</p>
        </div>
        <div>
          <p class="font-medium">Necessidades</p>
          <div class="text-sm">
            <template v-if="needsList.length > 0">
              <ul class="list-disc ml-5 space-y-1">
                <li v-for="(need, idx) in needsList" :key="idx">{{ need }}</li>
              </ul>
            </template>
            <template v-else>
              <span>-</span>
            </template>
          </div>
        </div>
        <div>
          <p class="font-medium">Histórico médico</p>

          <template>
            <div class="min-h-screen flex flex-col bg-gray-100">
              <HeaderComponent />
              <div class="flex-1 flex flex-col items-center justify-start pt-8 pb-24">
                <div v-if="isLoading" class="fixed inset-0 flex flex-col items-center justify-center bg-gray-100 bg-opacity-80 z-50">
                  <svg class="animate-spin h-8 w-8 text-blue-600 mb-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
                  </svg>
                  <span class="text-gray-600">Os dados estão sendo carregados...</span>
                </div>
                <div v-else class="w-full max-w-2xl mx-auto bg-gray-100 rounded-lg p-6 shadow flex flex-col items-center">
                  <!-- Detalhes do pet -->
                  <h2 class="text-2xl font-bold mb-4">Detalhes do Pet</h2>
            <img :src="pet?.photo || '/public/petmatchlogo.png'" alt="Foto do pet" class="w-24 h-24 rounded-full object-cover mb-2" />
                  <div class="text-xl font-semibold">{{ pet?.name }}</div>
            <div class="text-gray-600 mb-4">{{ pet?.type }} - {{ pet?.race }}</div>
                  <div class="w-full text-left">
                    <div class="mb-2"><span class="font-semibold">Descrição</span><br>{{ pet?.description }}</div>
                    <div class="mb-2"><span class="font-semibold">Espécie</span><br>{{ pet?.type }}</div>
                    <div class="mb-2"><span class="font-semibold">Raça</span><br>{{ pet?.race }}</div>
                    <div class="mb-2"><span class="font-semibold">Tamanho</span><br>{{ pet?.size }}</div>
                    <div class="mb-2"><span class="font-semibold">Peso</span><br>{{ pet?.weight }}</div>
                    <div class="mb-2"><span class="font-semibold">Idade</span><br>{{ pet?.age }}</div>
                    <div class="mb-2"><span class="font-semibold">Cor</span><br>{{ pet?.color }}</div>
                    <div class="mb-2"><span class="font-semibold">Sexo</span><br>{{ pet?.gender }}</div>
                    <div class="mb-2"><span class="font-semibold">Histórico Médico</span><br>{{ pet?.medical_history && pet?.medical_history !== 'string' ? pet?.medical_history : 'Nenhum' }}</div>
                  </div>
                  <!-- ... outros detalhes ... -->
                  <!-- Matchs -->
                  <div class="w-full mt-8">
                    <h3 class="text-lg font-bold mb-2">Matchs</h3>
                    <div v-if="matches && matches.length === 0" class="text-gray-500 pb-8">Nenhum usuário encontrou este pet ainda</div>
                    <div v-else>
                      <!-- ...cards de matchs... -->
                    </div>
                  </div>
                </div>
              </div>
              <NavBarComponent class="fixed bottom-0 left-0 w-full" />
            </div>
          </template>
          <div v-for="match in sortedPetMatches" :key="match.id" class="bg-primary text-white rounded-lg p-4 flex flex-col gap-2">
            <div class="flex gap-3">
              <div class="flex flex-col items-center">
                <img :src="getImageUrl(match.user.photo)" alt="Foto do usuário" class="w-16 h-16 rounded-full object-cover ring-2 ring-white/70" />
                <div class="mt-1 text-[11px] sm:text-xs font-semibold px-2 py-0.5 rounded-full select-none bg-white text-primary">
                  {{ formatCompatibility(match.compatibility) }}
                </div>
              </div>
              <div class="flex-1 flex flex-col justify-center">
                <p class="text-lg font-semibold">{{ match.user.name }}</p>
                <p class="text-sm text-white/90">{{ match.user.bio }}</p>
                <div class="mt-1 flex items-center gap-2">
                  <button
                    class="p-2 rounded-lg bg-white text-primary hover:bg-white/90 disabled:opacity-50 disabled:pointer-events-none"
                    :disabled="!match.user?.phone"
                    @click="callUser(match.user?.phone)"
                    title="Ligar"
                    aria-label="Ligar para o usuário"
                  >
                    <Phone class="h-4 w-4" />
                  </button>
                  <template v-if="match.user?.phone">
                    <a :href="`tel:${sanitizePhone(match.user.phone)}`" class="text-sm text-white hover:underline select-text break-all">
                      {{ match.user.phone }}
                    </a>
                  </template>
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
const sizeMap: Record<string, string> = {
  SMALL: 'Pequeno',
  MEDIUM: 'Médio',
  LARGE: 'Grande'
};
import HeaderComponent from '@/components/HeaderComponent.vue';
import NavBarComponent from '@/components/NavBarComponent.vue';
import { useRouter, useRoute } from 'vue-router';
import { ref, onMounted, computed } from 'vue';
import { Phone } from 'lucide-vue-next';
import { Edit, Trash2, ArrowLeft } from 'lucide-vue-next';
import type Pet from '@/http/pet';
import { fetchPetMatches, type PetMatch } from '@/http/match';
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
  AFFECTIONATE: 'Afetuoso',
  GENTLE: 'Gentil',
};
const genderMap: Record<string, string> = {
  MALE: 'Macho',
  FEMALE: 'Fêmea',
};
const needsMap: Record<string, string> = {
  specialFood: 'Alimentação especial',
  specialFeedingTime: 'Horários de alimentação',
  needsBackyard: 'Quintal',
  constantPresence: 'Presença constante',
  houseScreened: 'Casa telada',
  needsBeWithOtherAnimals: 'Com outros animais',
  needsBeTheOnlyAnimal: 'Único animal',
  hasSpecialCare: 'Cuidados especiais',
  haveIllnesses: 'Doenças',
  needsToBeCastrated: 'Castrar',
  needsSpecialVeterinaryCare: 'Veterinário especial',
  needsWalks: 'Passeios',
  needsToys: 'Brinquedos',
  grooming: 'Tosa',
};
const speciesMap: Record<string, string> = {
  DOG: 'Cachorro',
  CAT: 'Gato',
  BIRD: 'Pássaro',
  RABBIT: 'Coelho',
  HAMSTER: 'Hamster',
  FISH: 'Peixe',
  OTHER: 'Outro',
};
const conditionMap: Record<string, string> = {
  NONE: 'Nenhuma',
  BLIND: 'Cego(a)',
  MISSING_LEG_FRONT: 'Sem pata dianteira',
  MISSING_LEG_REAR: 'Sem pata traseira',
  AMPUTEE: 'Amputado(a)',
  PARAPLEGIC: 'Paraplégico(a)',
  QUADRIPLEGIC: 'Tetraplégico(a)',
  WHEELCHAIR_DEPENDENT: 'Depende de cadeira de rodas',
  CHRONIC_KIDNEY_DISEASE: 'Doença renal crônica',
  KIDNEY_FAILURE: 'Insuficiência renal',
  KIDNEY_STONES: 'Cálculo renal',
  URINARY_TRACT_INFECTION: 'Infecção urinária',
  PROTEINURIA: 'Proteinúria',
  HEART_MURMUR: 'Sopro no coração',
  CONGESTIVE_HEART_FAILURE: 'Insuficiência cardíaca congestiva',
  CARDIOMYOPATHY: 'Cardiomiopatia',
  HEARTWORM_DISEASE: 'Dirofilariose',
  HYPERTENSION: 'Hipertensão',
  ARTHRITIS: 'Artrite',
  DIABETES: 'Diabetes',
  HYPOTHYROIDISM: 'Hipotireoidismo',
  DENTAL_DISEASE: 'Doença dental',
  INCONTINENCE: 'Incontinência',
  DISABLED: 'Deficiência',
  CHRONIC_ILLNESS: 'Doença crônica',
  OTHER: 'Outra',
};

const router = useRouter();
const route = useRoute();
const pet = ref<Pet | null>(null);
const petMatches = ref<PetMatch[]>([]);
const isLoading = ref(true);
const isLoadingMatches = ref(true);
const sortedPetMatches = computed(() => {
  return [...petMatches.value].sort((a, b) => (b.compatibility ?? 0) - (a.compatibility ?? 0));
});

const needsList = computed(() => {
  const n = pet.value?.needs as Record<string, any> | undefined;
  if (!n) return [] as string[];
  return Object.entries(n)
    .filter(([key, val]) => typeof val === 'boolean' && val)
    .map(([key]) => needsMap[key] || key);
});

const conditionsList = computed(() => {
  const arr = pet.value?.info?.conditions as string[] | undefined;
  if (!Array.isArray(arr) || arr.length === 0) return [] as string[];
  return arr.map(c => conditionMap[c] || c);
});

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

const fetchMatches = async (petId: string) => {
  isLoadingMatches.value = true;
  petMatches.value = await fetchPetMatches(petId);
  isLoadingMatches.value = false;
};

const fetchPet = async () => {
  isLoading.value = true;
  const petId = route.params.petId as string;
  if (!petId) {
    isLoading.value = false;
    return;
  }
  const token = localStorage.getItem('token');
  const url = `${import.meta.env.VITE_API_URL || 'https://petmatch-back-end.onrender.com'}/v1/pet/detail/${petId}`;
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    isLoading.value = false;
    return;
  }
  const data = await response.json();
  pet.value = data;
  await fetchMatches(petId);
  isLoading.value = false;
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

function sanitizePhone(phone: string) {
  return (phone || '').replace(/[^\d+]/g, '');
}

function callUser(phone?: string) {
  if (!phone) return;
  window.location.href = `tel:${sanitizePhone(phone)}`;
}

function formatCompatibility(value?: number) {
  if (value == null || Number.isNaN(value)) return '--';
  let v = value;
  if (v <= 1) v = v * 100; // aceita escala 0-1
  v = Math.max(0, Math.min(100, v));
  return String(Math.round(v));
}
</script>
