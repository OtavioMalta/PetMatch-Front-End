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

// Criação de pet (JSON) e upload de fotos (multipart)

export const createPet = async (pet: Pet): Promise<Pet> => {
  const token = localStorage.getItem('token');
  const apiUrl = BASE_URL || 'https://petmatch-back-end.onrender.com';

  // Mapeia strings livres para os enums esperados pelo backend (UPPERCASE)
  const mapToEnum = (value?: string | null) => (value || '').toString().trim().toUpperCase();

  const payload: any = {
    name: pet.name,
    size: mapToEnum(pet.size), // SizeEnum: SMALL|MEDIUM|LARGE
    weight: pet.weight,
    age: pet.age,
    color: pet.color,
    gender: mapToEnum(pet.gender),
    type: {
      species: mapToEnum(pet.type?.species), // PetTypeEnum
      breed: pet.type?.breed || ''
    },
    info: {
      vaccinated: !!pet.info?.vaccinated,
      neuteredSpayed: !!pet.info?.neuteredSpayed,
      medicalHistory: pet.info?.medicalHistory || '',
      temperament: mapToEnum(pet.info?.temperament), // TemperamentTypeEnum
      goodWithKids: !!pet.info?.goodWithKids,
      goodWithPets: !!pet.info?.goodWithPets,
      activityLevel: mapToEnum(pet.info?.activityLevel), // ActivityLevelEnum
      description: pet.info?.description || '',
      // guardianTemporary é opcional no backend; não enviar quando vazio
      guardianTemporary: pet.info?.guardianTemporary?.id
        ? {
            id: pet.info.guardianTemporary.id,
            // Se vier customer.email da UI, envia para evitar NPE no upload de fotos
            ...(pet.info as any).guardianTemporary?.customer?.email
              ? { customer: { email: (pet.info as any).guardianTemporary.customer.email } }
              : {},
          }
        : undefined,
      adoptionStatus: mapToEnum(pet.info?.adoptionStatus) || 'PENDING',
      // No create, fotos não devem ser enviadas; usar endpoint específico
      // Enviar conditions apenas se for array de enums válidos (já mapeados pela UI)
      conditions: Array.isArray((pet as any).info?.conditions)
        ? (pet as any).info.conditions
        : undefined,
      city: pet.info?.city || '',
      neighborhood: pet.info?.neighborhood || ''
    },
    needs: pet.needs,
    specialNeeds: Array.isArray(pet.specialNeeds)
      ? pet.specialNeeds.map(mapToEnum)
      : []
  };

  const response = await fetch(`${apiUrl}/v1/pet/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`Erro ao criar pet: ${response.status} ${text}`);
  }

  return await response.json();
};

export const uploadPetPhotos = async (petId: string, files: File[], guardianId?: string): Promise<void> => {
  if (!files || files.length === 0) return;
  const token = localStorage.getItem('token');
  const apiUrl = BASE_URL || 'https://petmatch-back-end.onrender.com';

  const formData = new FormData();
  files.forEach((file) => formData.append('photos', file));
  if (guardianId) formData.append('guardianId', guardianId);

  const response = await fetch(`${apiUrl}/v1/pet/upload-photos/${encodeURIComponent(petId)}`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      // Não definir Content-Type manualmente (deixa o browser setar o boundary)
    },
    body: formData,
  });

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`Erro ao enviar fotos: ${response.status} ${text}`);
  }
};