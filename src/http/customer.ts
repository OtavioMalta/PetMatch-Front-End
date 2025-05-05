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
  timeWithPet: number;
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
  ageBetweenStart: number;
  ageBetweenEnd: number;
}

interface PetType {
  species: string;
  breed: string;
}

interface Address {
  street: string;
  number: number;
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