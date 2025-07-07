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
  photo: null;
}

interface Customer {
  name: string;
  email: string;
  password: string;
}

import { BASE_URL } from "./api";

export const registerCustomer = async (customerData: CustomerDTO): Promise<any> => {
  try {
    const apiUrl = BASE_URL || 'https://petmatch-back-end.onrender.com';
    console.log('URL da API:', `${apiUrl}/v1/customer/create`);
    console.log('Dados sendo enviados:', customerData);
    
    const response = await fetch(`${apiUrl}/v1/customer/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(customerData),
    });

    console.log('Status da resposta:', response.status);
    console.log('Headers da resposta:', Object.fromEntries(response.headers.entries()));

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Dados do erro:', errorData);
      throw new Error(errorData.message || `Erro ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erro ao cadastrar usuário:', error);
    throw error;
  }
};