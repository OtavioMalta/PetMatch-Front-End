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
                <div class="p-2 bg-gray-500 rounded-lg cursor-pointer hover:bg-gray-600 transition-colors" @click="async () => logout()" title="Sair">
                    <LogOut class="h-5 w-5 text-white" />
                </div>
            </div>
        </div>
        <div class="flex flex-col gap-4 text-base text-foreground h-125 mx-5 overflow-y-auto">
            <div class="flex items-center gap-3 py-2">
                                <img
                                    v-if="user?.customerInfo?.photo && user.customerInfo.photo.length > 0"
                                    :src="'data:image/jpeg;base64,' + user.customerInfo.photo"
                                    alt="Foto do perfil"
                                    class="w-20 h-20 rounded-full object-cover"
                                />
                <div>
                    <p class="text-xl font-semibold">{{ user?.customerInfo?.customer?.name || '-' }}</p>
                    <p class="text-sm text-muted-foreground">{{ user?.customerInfo?.customer?.email || '-' }}</p>
                </div>
            </div>
            <div class="grid grid-cols-1 gap-3">
                <div>
                    <p class="font-medium">Biografia</p>
                    <p class="text-sm">{{ user?.customerInfo?.biography || '-' }}</p>
                </div>
                <div>
                    <p class="font-medium">Telefone</p>
                    <p class="text-sm">{{ user?.customerInfo?.phone || '-' }}</p>
                </div>
                <div>
                    <p class="font-medium">Endereço</p>
                    <p class="text-sm">{{ formatAddress(user?.customerInfo?.address) }}</p>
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
import { LogOut, User, Edit, Trash2, Plus } from 'lucide-vue-next';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
import { loadGuardianDefinitiveById, deleteCustomer } from '@/http/customer';
import { onBeforeMount, ref } from 'vue';

const { commit } = useStore();
const router = useRouter();

const logout = async () => {
	await commit(CLEAR_AUTH);
	await router.push('/login');
}

const user = ref<any>(null);
const isLoading = ref<boolean>(true);

const getUserId = (): string | null => {
    // Agora o userId é salvo diretamente no localStorage após o login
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
        await deleteCustomer(userId);
        
        // Limpar dados locais após exclusão bem-sucedida
        await commit(CLEAR_AUTH);
        
        alert('Conta excluída com sucesso!');
        
        // Redirecionar para a página de login
        await router.push('/login');
    } catch (error) {
        console.error('Erro ao excluir perfil:', error);
        
        let errorMessage = 'Erro ao excluir perfil. Tente novamente.';
        if (error instanceof Error) {
            errorMessage = error.message;
        }
        
        alert(errorMessage);
    }
}

const addPet = async () => {
    await router.push('/register-pet');
}

onBeforeMount(async () => {
    try {
        const storedId = getUserId();
        if (!storedId) {
            isLoading.value = false;
            return;
        }
        user.value = await loadGuardianDefinitiveById(storedId);
    } catch (e) {
        console.error('Erro ao carregar dados do usuário', e);
    } finally {
        isLoading.value = false;
    }
});

</script>