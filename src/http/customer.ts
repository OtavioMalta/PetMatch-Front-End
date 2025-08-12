export interface CustomerDTO {
  customer: Customer;
  customerInfo: CustomerInfo;
  address: Address;
  wishes: Wishes;
  features: Features;
}

interface Features {
  ownsOtherAnimals: boolean;
  hasBackyard: boolean;
  houseScreened: boolean;
  workFromHome: boolean;
  timeWithPet: number | null;
  streetAccess: boolean;
  hasPurchasingPowerToCastrate: boolean;
  hasPurchasingPowerToVaccinate: boolean;
  hasPurchasingPowerToVeterinaryNeeds: boolean;
}

interface Wishes {
  petType: PetType;
  petAge: PetAge;
  size: string;
  temperament: string;
  activityLevel: string;
  goodWithKidsRequired: boolean;
  goodWithPetsRequired: boolean;
  neuteredOnly: boolean;
  vaccinatedOnly: boolean;
  grooming: boolean;
  acceptsSpecialNeeds: string;
  leashTrainedPreferred: boolean;
  apartmentFriendly: boolean;
  litterBoxTrainedPreferred: boolean;
  indoorOnly: boolean;
}

interface PetAge {
  ageBetweenStart: number | null;
  ageBetweenEnd: number | null;
}

interface PetType {
  species: string;
  breed: string;
}

interface Address {
  street: string;
  number: number | null;
  isApartment: boolean;
  apartmentNumber: string;
  apartmentBlock: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
}

interface CustomerInfo {
  cpf: string;
  phone: string;
  biography: string;
  photo: string | null;
}

interface Customer {
  name: string;
  email: string;
  password: string;
}

import { BASE_URL } from "./api";

export const registerCustomer = async (customerData: any) => {
  try {
    const apiUrl = BASE_URL || 'https://petmatch-back-end.onrender.com';
    console.log('URL da API:', `${apiUrl}/v1/customer/create`);
    console.log('Dados sendo enviados:', JSON.stringify(customerData, null, 2));
    
    const token = localStorage.getItem('token');
    const response = await fetch(`${apiUrl}/v1/customer/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(customerData),
    });

    console.log('Status da resposta:', response.status);

    if (!response.ok) {
      let errorMessage = `Erro ${response.status}: ${response.statusText}`;
      
      try {
        const errorData = await response.json();
        console.error('Dados completos do erro:', JSON.stringify(errorData, null, 2));
        
        // Tenta extrair mensagem de erro de diferentes formatos possíveis
        if (errorData.message) {
          errorMessage = errorData.message;
        } else if (errorData.error) {
          errorMessage = errorData.error;
        } else if (errorData.details) {
          errorMessage = errorData.details;
        } else if (typeof errorData === 'string') {
          errorMessage = errorData;
        }
        
        // Se há erros de validação específicos, adiciona ao log
        if (errorData.errors) {
          console.error('Erros de validação:', JSON.stringify(errorData.errors, null, 2));
          errorMessage += ` - Detalhes: ${JSON.stringify(errorData.errors)}`;
        }
        
        // Log de todos os campos do erro para debug
        console.error('Todos os campos do erro:', Object.keys(errorData));
        
      } catch (parseError) {
        console.error('Erro ao fazer parse da resposta de erro:', parseError);
        // Tenta ler como texto se não conseguir fazer parse como JSON
        try {
          const errorText = await response.text();
          console.error('Resposta de erro como texto:', errorText);
          errorMessage = errorText;
        } catch (textError) {
          console.error('Erro ao ler resposta como texto:', textError);
        }
      }
      
      throw new Error(errorMessage);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erro ao cadastrar usuário:', error);
    throw error;
  }
};

export const registerGuardianTemporary = async (customerData: any) => {
  try {
    const apiUrl = BASE_URL || 'https://petmatch-back-end.onrender.com';
    console.log('URL da API (temporário):', `${apiUrl}/v1/customer/create`);
    console.log('Dados sendo enviados (temporário):', JSON.stringify(customerData, null, 2));

    const token = localStorage.getItem('token');
    const response = await fetch(`${apiUrl}/v1/customer/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(customerData),
    });

    console.log('Status da resposta (temporário):', response.status);

    if (!response.ok) {
      let errorMessage = `Erro ${response.status}: ${response.statusText}`;
      try {
        const errorData = await response.json();
        if (errorData.message) errorMessage = errorData.message;
        else if (errorData.error) errorMessage = errorData.error;
        else if (errorData.details) errorMessage = errorData.details;
        else if (typeof errorData === 'string') errorMessage = errorData;
      } catch {
        try {
          const errorText = await response.text();
          errorMessage = errorText;
        } catch {}
      }
      throw new Error(errorMessage);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erro ao cadastrar tutor temporário:', error);
    throw error;
  }
};

// Load guardian definitive by id
export const loadGuardianDefinitiveById = async (id: string) => {
  const apiUrl = BASE_URL || 'https://petmatch-back-end.onrender.com';
  const response = await fetch(`${apiUrl}/api/guardian-definitive/${id}`, {
    method: 'GET',
    headers: { 'Accept': 'application/json' },
  });
  if (!response.ok) {
    throw new Error(`Erro ${response.status}: ${response.statusText}`);
  }
  return await response.json();
};