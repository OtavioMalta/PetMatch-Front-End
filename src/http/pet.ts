import { BASE_URL } from "./api";

export default interface Pet {
  name: string;
  size: string;
  weight: number;
  age: Age;
  color: string;
  gender: string;
  type: Type;
  info: Info;
  needs: Needs;
  specialNeeds: string[];
}

interface Needs {
  specialFood: boolean;
  specialFeedingTime: boolean;
  needsBackyard: boolean;
  constantPresence: boolean;
  houseScreened: boolean;
  needsBeWithOtherAnimals: boolean;
  needsBeTheOnlyAnimal: boolean;
  hasSpecialCare: boolean;
  haveIllnesses: boolean;
  needsToBeCastrated: boolean;
  needsSpecialVeterinaryCare: boolean;
  needsWalks: boolean;
  needsToys: boolean;
  grooming: boolean;
  specialCareInstructions: string;
}

interface Info {
  vaccinated: boolean;
  neuteredSpayed: boolean;
  medicalHistory: string;
  temperament: string;
  goodWithKids: boolean;
  goodWithPets: boolean;
  activityLevel: string;
  guardianTemporary: GuardianTemporary;
  description: string;
  photos: any[];
  adoptionStatus: string;
  conditions: string[];
  city: string;
  neighborhood: string;
}

interface GuardianTemporary {
  id: string;
}

interface Type {
  species: string;
  breed: string;
}

interface Age {
  ageBetweenStart: number;
  ageBetweenEnd: number;
}

export const loadPets = async (page = 0): Promise<Pet[]> => {
  console.log("Token no loadPets:", localStorage.getItem('token'));
  const token = localStorage.getItem('token');
  console.log("Token no loadPets:", token);
  const url = `${BASE_URL}/v1/pet/random?page=${page}`;
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error("Erro ao buscar pets do backend");
  }
  const data = await response.json();
  return data.content;
};