import { BASE_URL } from "./api";

export default interface Pet {
  id: string;
  name: string;
  photo?: string;
  size: string;
  weight: number;
  age: Age;
  color: string;
  gender: string;
  type: Type;
  info: Info;
  needs: Needs;
  specialNeeds: string[];
  score?: number;
}

interface Needs {
  id?: string;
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
  id?: string;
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
  id?: string;
  species: string;
  breed: string;
}

interface Age {
  ageBetweenStart: number;
  ageBetweenEnd: number;
  monthOrYear?: string;
}

export const loadPets = async (page = 0, userId?: string): Promise<Pet[]> => {
  console.log("Token no loadPets:", localStorage.getItem('token'));
  const token = localStorage.getItem('token');
  console.log("Token no loadPets:", token);
  
  // Constrói a URL com userId se fornecido
  let url = `${BASE_URL}/v1/pet/random?page=${page}`;
  if (userId) {
    url += `&userId=${userId}`;
  }
  
  console.log("URL da requisição:", url);
  console.log("userId sendo enviado:", userId);
  
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
  });
  
  console.log("Status da resposta:", response.status);
  console.log("Headers da resposta:", Object.fromEntries(response.headers.entries()));
  
  if (!response.ok) {
    const errorText = await response.text();
    console.error("❌ Erro na resposta:", errorText);
    throw new Error(`Erro ao buscar pets do backend: ${response.status} - ${errorText}`);
  }
  
  const data = await response.json();
  console.log("Dados brutos da resposta:", data);
  console.log("Estrutura da resposta:", {
    hasContent: 'content' in data,
    contentType: typeof data.content,
    contentLength: Array.isArray(data.content) ? data.content.length : 'N/A',
    keys: Object.keys(data)
  });
  
  if (!data.content || !Array.isArray(data.content)) {
    console.warn("Resposta não contém array 'content', retornando array vazio");
    return [];
  }
  
  return data.content;
};

// Criação de pet (JSON) e upload de fotos (multipart)


export const createPet = async (pet: Pet, files: File[]): Promise<Pet> => {
  const token = localStorage.getItem('token');
  const apiUrl = BASE_URL || 'https://petmatch-back-end.onrender.com';

  // Mapeia strings livres para os enums esperados pelo backend (UPPERCASE)
  const mapToEnum = (value?: string | null) => (value || '').toString().trim().toUpperCase();
  const mapActivity = (value?: string | null) => {
    const v = (value || '').toString().trim().toUpperCase();
    if (!v) return 'SEDENTARY';
    if (v === 'ACTIVE') return 'HIGH';
    if (v === 'VERY_ACTIVE') return 'HYPERACTIVE';
    return v; // SEDENTARY, LIGHT, MODERATE, HIGH, HYPERACTIVE, NONE
  };

  // Monta o payload conforme esperado pelo backend
  const payload: any = {
    id: '', // Será preenchido pelo backend
    name: pet.name || 'string',
    size: mapToEnum(pet.size) || 'SMALL',
    weight: pet.weight || 0,
    age: {
      ageBetweenStart: pet.age?.ageBetweenStart || 0,
      ageBetweenEnd: pet.age?.ageBetweenEnd || 0,
      monthOrYear: 'MONTH' // Campo obrigatório
    },
    color: pet.color || 'string',
    gender: mapToEnum(pet.gender) || 'MALE',
    info: {
      id: '', // Será preenchido pelo backend
      vaccinated: !!pet.info?.vaccinated,
      neuteredSpayed: !!pet.info?.neuteredSpayed,
      medicalHistory: pet.info?.medicalHistory || 'string',
      temperament: mapToEnum(pet.info?.temperament) || 'FRIENDLY',
      goodWithKids: !!pet.info?.goodWithKids,
      goodWithPets: !!pet.info?.goodWithPets,
      activityLevel: mapActivity(pet.info?.activityLevel) || 'SEDENTARY',
      description: pet.info?.description || 'string',
      photos: [], // Campo obrigatório
      adoptionStatus: 'PENDING',
      conditions: ['NONE'] // Campo obrigatório
    },
    needs: {
      id: '', // Será preenchido pelo backend
      specialFood: !!pet.needs?.specialFood,
      specialFeedingTime: !!pet.needs?.specialFeedingTime,
      needsBackyard: !!pet.needs?.needsBackyard,
      constantPresence: !!pet.needs?.constantPresence,
      houseScreened: !!pet.needs?.houseScreened,
      needsBeWithOtherAnimals: !!pet.needs?.needsBeWithOtherAnimals,
      needsBeTheOnlyAnimal: !!pet.needs?.needsBeTheOnlyAnimal,
      hasSpecialCare: !!pet.needs?.hasSpecialCare,
      haveIllnesses: !!pet.needs?.haveIllnesses,
      needsToBeCastrated: !!pet.needs?.needsToBeCastrated,
      needsSpecialVeterinaryCare: !!pet.needs?.needsSpecialVeterinaryCare,
      needsWalks: !!pet.needs?.needsWalks,
      needsToys: !!pet.needs?.needsToys,
      grooming: !!pet.needs?.grooming,
      specialCareInstructions: pet.needs?.specialCareInstructions || 'string'
    },
    type: {
      id: '', // Será preenchido pelo backend
      species: mapToEnum(pet.type?.species) || 'DOG',
      breed: pet.type?.breed || 'string'
    },
    specialNeeds: ['NONE'] // Campo obrigatório
  };

  console.log('Payload sendo enviado:', payload);

  const formData = new FormData();
  formData.append('petData', JSON.stringify(payload));
  // Adiciona as fotos
  if (files && files.length > 0) {
    files.forEach((file) => {
      formData.append('photos', file);
    });
  }

  console.log('FormData sendo enviado:');
  console.log('- petData:', JSON.stringify(payload));
  console.log('- photos count:', files?.length || 0);

  const response = await fetch(`${apiUrl}/v1/pet/create`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
    body: formData,
  });

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`Erro ao criar pet: ${response.status} ${text}`);
  }

  return await response.json();
};

export const updatePet = async (petId: string, pet: Pet, files: File[], removedPhotoIndices: number[] = []): Promise<Pet> => {
  const token = localStorage.getItem('token');
  const apiUrl = BASE_URL || 'https://petmatch-back-end.onrender.com';

  // Mapeia strings livres para os enums esperados pelo backend (UPPERCASE)
  const mapToEnum = (value?: string | null) => (value || '').toString().trim().toUpperCase();
  const mapActivity = (value?: string | null) => {
    const v = (value || '').toString().trim().toUpperCase();
    if (!v) return 'SEDENTARY';
    if (v === 'ACTIVE') return 'HIGH';
    if (v === 'VERY_ACTIVE') return 'HYPERACTIVE';
    return v;
  };

  // Processa fotos novas para base64
  const processNewPhotos = async (files: File[]) => {
    if (!files || files.length === 0) return { base64: [], names: [] };
    
    const base64Photos: string[] = [];
    const photoNames: string[] = [];
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      try {
        const base64 = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            const result = reader.result as string;
            resolve(result); // Mantém o prefixo data:image/...;base64,
          };
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
        
        base64Photos.push(base64);
        photoNames.push(file.name);
        console.log(`📤 Foto nova ${i} convertida para base64:`, base64.substring(0, 50) + '...');
      } catch (error) {
        console.error(`📤 Erro ao converter foto nova ${i} para base64:`, error);
      }
    }
    
    return { base64: base64Photos, names: photoNames };
  };

  // Processa fotos novas para base64
  const newPhotosData = await processNewPhotos(files);

  // Monta o payload usando o novo comportamento JSON com photoManagement
  const payload: any = {
    id: petId,
    name: pet.name || '',
    size: mapToEnum(pet.size) || 'SMALL',
    weight: pet.weight || 0,
    age: {
      ageBetweenStart: pet.age?.ageBetweenStart || 0,
      ageBetweenEnd: pet.age?.ageBetweenEnd || 0,
      monthOrYear: pet.age?.monthOrYear || 'MONTH'
    },
    color: pet.color || '',
    gender: mapToEnum(pet.gender) || 'MALE',
    type: {
      id: pet.type?.id || '',
      species: mapToEnum(pet.type?.species) || 'DOG',
      breed: pet.type?.breed || 'string'
    },
    needs: {
      id: pet.needs?.id || '',
      specialFood: !!pet.needs?.specialFood,
      specialFeedingTime: !!pet.needs?.specialFeedingTime,
      needsBackyard: !!pet.needs?.needsBackyard,
      constantPresence: !!pet.needs?.constantPresence,
      houseScreened: !!pet.needs?.houseScreened,
      needsBeWithOtherAnimals: !!pet.needs?.needsBeWithOtherAnimals,
      needsBeTheOnlyAnimal: !!pet.needs?.needsBeTheOnlyAnimal,
      hasSpecialCare: !!pet.needs?.hasSpecialCare,
      haveIllnesses: !!pet.needs?.haveIllnesses,
      needsToBeCastrated: !!pet.needs?.needsToBeCastrated,
      needsSpecialVeterinaryCare: !!pet.needs?.needsSpecialVeterinaryCare,
      needsWalks: !!pet.needs?.needsWalks,
      needsToys: !!pet.needs?.needsToys,
      grooming: !!pet.needs?.grooming,
      specialCareInstructions: pet.needs?.specialCareInstructions || 'string'
    },
    info: {
      id: pet.info?.id || '',
      vaccinated: !!pet.info?.vaccinated,
      neuteredSpayed: !!pet.info?.neuteredSpayed,
      medicalHistory: pet.info?.medicalHistory || 'string',
      temperament: mapToEnum(pet.info?.temperament) || 'FRIENDLY',
      goodWithKids: !!pet.info?.goodWithKids,
      goodWithPets: !!pet.info?.goodWithPets,
      activityLevel: mapActivity(pet.info?.activityLevel) || 'SEDENTARY',
      description: pet.info?.description || 'string',
      adoptionStatus: pet.info?.adoptionStatus || 'PENDING',
      conditions: pet.info?.conditions || ['NONE'],
      city: pet.info?.city || 'string',
      neighborhood: pet.info?.neighborhood || 'string'
    },
    specialNeeds: pet.specialNeeds || ['NONE']
  };

  // Adiciona photoManagement se há fotos novas ou removidas
  if (newPhotosData.base64.length > 0 || removedPhotoIndices.length > 0) {
    payload.photoManagement = {};
    
    // Adiciona fotos novas se houver
    if (newPhotosData.base64.length > 0) {
      payload.photoManagement.newPhotosBase64 = newPhotosData.base64;
      payload.photoManagement.newPhotosBase64Names = newPhotosData.names;
    }
    
    // Adiciona fotos removidas se houver
    if (removedPhotoIndices.length > 0) {
      payload.photoManagement.deleteExistingPhotos = removedPhotoIndices;
    }
  }

  console.log('📤 Payload de atualização sendo enviado (JSON com photoManagement):', payload);
  console.log('📤 Campos específicos:');
  console.log('- Nome:', payload.name);
  console.log('- Peso:', payload.weight);
  console.log('- Sexo:', payload.gender);
  console.log('- Cor:', payload.color);
  console.log('- Fotos novas:', newPhotosData.base64.length);
  console.log('- Fotos existentes originais:', pet.info?.photos?.length || 0);
  console.log('- Fotos removidas (índices):', removedPhotoIndices);
  console.log('- photoManagement:', payload.photoManagement);

  // Usa application/json com o novo comportamento photoManagement
  const response = await fetch(`${apiUrl}/v1/pet/edit/${petId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`Erro ao atualizar pet: ${response.status} ${text}`);
  }

  const result = await response.json();
  console.log('📤 Pet atualizado com sucesso:', result);
  console.log('📤 Fotos no resultado:', result.info?.photos?.length || 0);
  
  return result;
};

export const uploadPetPhotos = async (petId: string, files: File[], guardianId?: string): Promise<void> => {
  if (!files || files.length === 0) return;
  const token = localStorage.getItem('token');
  const apiUrl = BASE_URL || 'https://petmatch-back-end.onrender.com';

  console.log('📤 Upload de fotos para pet:', petId);
  console.log('📤 Número de fotos a enviar:', files.length);
  files.forEach((file, index) => {
    console.log(`📤 Foto ${index + 1}:`, file.name, file.size, 'bytes');
  });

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