<template>
    <HeaderComponent />
	<div class="flex flex-col h-full">
        <div class="flex flex-row items-center justify-between px-3">
            <h2 class="text-2xl font-bold my-3">Perfil</h2>
            <div class="flex items-center gap-3">
                <div class="p-2 bg-blue-500 rounded-lg cursor-pointer hover:bg-blue-600 transition-colors" @click="async () => await editProfile()" title="Editar perfil">
                    <Edit class="h-5 w-5 text-white" />
                </div>
                <div class="p-2 bg-red-500 rounded-lg cursor-pointer hover:bg-red-600 transition-colors" @click="async () => await deleteProfile()" title="Excluir perfil">
                    <Trash2 class="h-5 w-5 text-white" />
                </div>
                <div class="p-2 bg-green-500 rounded-lg cursor-pointer hover:bg-green-600 transition-colors" @click="async () => await addPet()" title="Adicionar pet">
                    <Plus class="h-5 w-5 text-white" />
                </div>
                <div class="p-2 bg-blue-400 rounded-lg cursor-pointer hover:bg-blue-500 transition-colors" @click="handleRefresh" title="Atualizar dados" :class="{ 'animate-spin': isLoading }">
                    <RefreshCw class="h-5 w-5 text-white" />
                </div>
                <div class="p-2 bg-gray-500 rounded-lg cursor-pointer hover:bg-gray-600 transition-colors" @click="async () => logout()" title="Sair">
                    <LogOut class="h-5 w-5 text-white" />
                </div>
            </div>
        </div>
        <div class="flex flex-col gap-4 text-base text-foreground h-125 mx-5 overflow-y-auto">
            <div class="flex items-center gap-3 py-2">
                                <img
                    v-if="userData?.customerInfo?.photo && userData.customerInfo.photo.length > 0"
                    :src="'data:image/jpeg;base64,' + userData.customerInfo.photo"
                                    alt="Foto do perfil"
                                    class="w-20 h-20 rounded-full object-cover"
                                />
                <div>
                    <p class="text-xl font-semibold">{{ userData?.customerInfo?.customer?.name || '-' }}</p>
                    <p class="text-sm text-muted-foreground">{{ userData?.customerInfo?.customer?.email || '-' }}</p>
                </div>
            </div>
            <div class="grid grid-cols-1 gap-3">
                <div>
                    <p class="font-medium">Biografia</p>
                    <p class="text-sm">{{ userData?.customerInfo?.biography || '-' }}</p>
                </div>
                <div>
                    <p class="font-medium">Telefone</p>
                    <p class="text-sm">{{ userData?.customerInfo?.phone || '-' }}</p>
                </div>
                <div>
                    <p class="font-medium">Endereço</p>
                    <p class="text-sm">{{ formatAddress(userData?.customerInfo?.address) }}</p>
                </div>
            </div>
        </div>
	</div>
	<NavBarComponent />
</template>

<script setup lang="ts">
import HeaderComponent from '@/components/HeaderComponent.vue';
import NavBarComponent from '@/components/NavBarComponent.vue';

import Skeleton from '@/components/ui/skeleton/Skeleton.vue';
import { CLEAR_AUTH } from '@/store';
import { LogOut, User, Edit, Trash2, Plus, RefreshCw } from 'lucide-vue-next';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
import { deleteCustomer } from '@/http/customer';
import { onBeforeMount, ref, computed } from 'vue';
import { useUserData } from '@/composables/useUserData';

const { commit, dispatch } = useStore();
const router = useRouter();

// Usa o novo sistema de cache
const { userData, isLoading, error, refreshUserData, forceClearCache } = useUserData();

// Limpa cache ao montar o componente para garantir dados frescos
onBeforeMount(async () => {
  console.log('ProfileView montando, verificando cache...');
  const currentUserId = localStorage.getItem('userId');
  console.log('userId atual:', currentUserId);
  
  // Se não há userId, limpa o cache
  if (!currentUserId) {
    console.log('Sem userId, limpando cache');
    forceClearCache();
  }
});

const logout = async () => {
	await dispatch(CLEAR_AUTH);
	await router.push('/login');
}

const getUserId = (): string | null => {
    return localStorage.getItem('userId');
}

const formatAddress = (addr?: any): string => {
    if (!addr) return '-';
    const parts = [addr.street, addr.number, addr.neighborhood, addr.city, addr.state, addr.zipCode].filter(Boolean);
    return parts.join(', ');
}

const editProfile = async () => {
    await router.push('/edit-profile');
}

const deleteProfile = async () => {
    const userId = getUserId();
    if (!userId) {
        alert('ID do usuário não encontrado');
        return;
    }

    // Confirmação antes de excluir
    const confirmed = confirm(
        'Tem certeza que deseja excluir sua conta? Esta ação não pode ser desfeita e todos os seus dados serão perdidos permanentemente.'
    );

    if (!confirmed) {
        return;
    }

    try {
        console.log('Iniciando exclusão do usuário:', userId);
        const result = await deleteCustomer(userId);
        console.log('Resultado da exclusão:', result);
        
        // Limpar dados locais após exclusão bem-sucedida
        await dispatch(CLEAR_AUTH);
        
        alert('Conta excluída com sucesso!');
        
        // Redirecionar para a página de login
        await router.push('/login');
    } catch (error) {
        console.error('Erro ao excluir perfil:', error);
        
        let errorMessage = 'Erro ao excluir perfil. Tente novamente.';
        
        if (error instanceof Error) {
            errorMessage = error.message;
        } else if (typeof error === 'string') {
            errorMessage = error;
        } else if (error && typeof error === 'object' && 'message' in error) {
            errorMessage = (error as any).message;
        }
        
        // Log detalhado do erro para debugging
        console.error('Detalhes do erro:', {
            error,
            type: typeof error,
            message: errorMessage,
            stack: error instanceof Error ? error.stack : 'N/A'
        });
        
        alert(`Erro ao excluir perfil: ${errorMessage}`);
    }
}

const addPet = async () => {
    await router.push('/register-pet');
}

// Adiciona botão de atualização no header
const handleRefresh = async () => {
    try {
        await refreshUserData();
    } catch (error) {
        console.error('Erro ao atualizar dados:', error);
    }
};

</script>