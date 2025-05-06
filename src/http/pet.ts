import mockedPets from './mockedPets.json';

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

export const loadPets = (): Pet[] => {
  return mockedPets;
};