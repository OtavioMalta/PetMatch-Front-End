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

// Nova interface para o payload do endpoint guardian-definitive
interface GuardianDefinitivePayload {
  id: string;
  customerInfo: {
    id: string;
    address: {
      street: string;
      number: number;
      isApartment: boolean;
      apartmentNumber: string;
      apartmentBlock: string;
      neighborhood: string;
      city: string;
      state: string;
      zipCode: string;
    };
    cpf: string;
    phone: string;
    photo: string | null;
    biography: string;
    customer: {
      name: string;
      email: string;
      password: string;
    };
  };
  guardianDefinitiveFeatures: {
    id: string;
    ownsOtherAnimals: boolean;
    hasBackyard: boolean;
    houseScreened: boolean;
    workFromHome: boolean;
    timeWithPet: number;
    streetAccess: boolean;
    hasPurchasingPowerToCastrate: boolean;
    hasPurchasingPowerToVaccinate: boolean;
    hasPurchasingPowerToVeterinaryNeeds: boolean;
  };
  guardianDefinitiveWishes: {
    id: string;
    petType: {
      active: boolean;
      createdAt: string;
      createdBy: string;
      updateAt: string;
      updateBy: string;
      id: string;
      species: string;
      breed: string;
    };
    petAge: {
      ageBetweenStart: number;
      ageBetweenEnd: number;
      monthOrYear: string;
    };
    size: string;
    temperament: string;
    activityLevel: string;
    goodWithKidsRequired: boolean;
    goodWithPetsRequired: boolean;
    neuteredOnly: boolean;
    vaccinatedOnly: boolean;
    grooming: boolean;
    acceptsSpecialNeeds: string[];
    leashTrainedPreferred: boolean;
    apartmentFriendly: boolean;
    litterBoxTrainedPreferred: boolean;
    indoorOnly: boolean;
  };
}

// Nova interface para o payload do endpoint guardian-temporary
interface GuardianTemporaryPayload {
  id: string;
  customerInfo: {
    id: string;
    address: {
      street: string;
      number: number;
      isApartment: boolean;
      apartmentNumber: string;
      apartmentBlock: string;
      neighborhood: string;
      city: string;
      state: string;
      zipCode: string;
    };
    cpf: string;
    phone: string;
    photo: string | null;
    biography: string;
    customer: {
      name: string;
      email: string;
      password: string;
    };
  };
  pets: Array<{
    id: string;
    name: string;
    size: string;
    weight: number;
    age: {
      ageBetweenStart: number;
      ageBetweenEnd: number;
      monthOrYear: string;
    };
    color: string;
    gender: string;
    info: {
      id: string;
      vaccinated: boolean;
      neuteredSpayed: boolean;
      medicalHistory: string;
      temperament: string;
      goodWithKids: boolean;
      goodWithPets: boolean;
      activityLevel: string;
      guardianTemporary: {
        id: string;
        address: {
          street: string;
          number: number;
          isApartment: boolean;
          apartmentNumber: string;
          apartmentBlock: string;
          neighborhood: string;
          city: string;
          state: string;
          zipCode: string;
        };
        cpf: string;
        phone: string;
        photo: string | null;
        biography: string;
        customer: {
          name: string;
          email: string;
          password: string;
        };
      };
      description: string;
      photos: string[][];
      adoptionStatus: string;
      conditions: string[];
      city: string;
      neighborhood: string;
    };
    needs: {
      id: string;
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
    };
    type: {
      id: string;
      species: string;
      breed: string;
    };
    specialNeeds: string[];
    photos: string[];
    score: number;
  }>;
}

// Função auxiliar para converter valores vazios para null
const convertEmptyToNull = (value: any): any => {
  if (value === '' || value === undefined || value === null) {
    return null;
  }
  return value;
};

// Função auxiliar para limpar e validar base64
const cleanBase64Photo = (photo: string | null): string | null => {
  if (!photo || photo === '') {
    return null;
  }
  
  try {
    // Remove possíveis prefixos de data URL
    if (photo.startsWith('data:image/')) {
      const base64Start = photo.indexOf(',');
      if (base64Start !== -1) {
        photo = photo.substring(base64Start + 1);
      }
    }
    
    // Remove caracteres inválidos de base64
    photo = photo.replace(/[^A-Za-z0-9+/=]/g, '');
    
    // Valida se é base64 válido
    if (photo.length % 4 !== 0) {
      console.warn('Base64 inválido, removendo foto');
      return null;
    }
    
    // Adiciona padding se necessário
    while (photo.length % 4 !== 0) {
      photo += '=';
    }
    
    console.log('Foto base64 limpa e válida, tamanho:', photo.length);
    return photo;
  } catch (error) {
    console.error('Erro ao limpar base64:', error);
    return null;
  }
};

// Função auxiliar para converter espécie para enum
const convertSpeciesToEnum = (species: string): string => {
  if (!species) return 'DOG';
  const validEnums = ['DOG', 'CAT', 'BIRD', 'RABBIT', 'HAMSTER', 'FISH', 'OTHER'];
  const upper = species.toString().trim().toUpperCase();
  if (validEnums.includes(upper)) return upper;
  const speciesLower = species.toLowerCase();
  if (speciesLower.includes('cão') || speciesLower.includes('cachorro') || speciesLower.includes('dog')) {
    return 'DOG';
  } else if (speciesLower.includes('gato') || speciesLower.includes('cat')) {
    return 'CAT';
  } else if (speciesLower.includes('ave') || speciesLower.includes('bird')) {
    return 'BIRD';
  } else if (speciesLower.includes('coelho') || speciesLower.includes('rabbit')) {
    return 'RABBIT';
  } else if (speciesLower.includes('hamster')) {
    return 'HAMSTER';
  } else if (speciesLower.includes('peixe') || speciesLower.includes('fish')) {
    return 'FISH';
  } else if (speciesLower.includes('outro') || speciesLower.includes('other')) {
    return 'OTHER';
  }
  return 'DOG';
};

// Função auxiliar para converter tamanho para enum
const convertSizeToEnum = (size: string): string => {
  if (!size) return 'SMALL';
  const sizeLower = size.toLowerCase();
  if (sizeLower.includes('pequeno') || sizeLower.includes('small')) {
    return 'SMALL';
  } else if (sizeLower.includes('médio') || sizeLower.includes('medium')) {
    return 'MEDIUM';
  } else if (sizeLower.includes('grande') || sizeLower.includes('large')) {
    return 'LARGE';
  }
  return 'SMALL';
};

// Função auxiliar para converter temperamento para enum
const convertTemperamentToEnum = (temperament: string): string => {
  if (!temperament) return 'FRIENDLY';
  const tempLower = temperament.toLowerCase();
  if (tempLower.includes('amigável') || tempLower.includes('friendly')) {
    return 'FRIENDLY';
  } else if (tempLower.includes('calmo') || tempLower.includes('calm')) {
    return 'CALM';
  } else if (tempLower.includes('energético') || tempLower.includes('energetic')) {
    return 'ENERGETIC';
  } else if (tempLower.includes('independente') || tempLower.includes('independent')) {
    return 'INDEPENDENT';
  } else if (tempLower.includes('brincalhão') || tempLower.includes('playful')) {
    return 'PLAYFUL';
  }
  return 'FRIENDLY';
};

// Função auxiliar para converter nível de atividade para enum aceito pelo backend
const convertActivityLevelToEnum = (activityLevel: string): string => {
  if (!activityLevel) return 'SEDENTARY';
  const value = activityLevel.toString().trim().toLowerCase();

  // NONE
  if (value === 'none' || value === 'nenhum') return 'NONE';

  // SEDENTARY
  if (value.includes('sedent')) return 'SEDENTARY';

  // LIGHT
  if (value.includes('leve') || value.includes('light')) return 'LIGHT';

  // MODERATE
  if (value.includes('moderad') || value.includes('moderate')) return 'MODERATE';

  // HIGH (antigo ACTIVE)
  if (value === 'active' || value.includes('ativo')) return 'HIGH';

  // HYPERACTIVE (antigo VERY_ACTIVE)
  if (value.includes('muito ativo') || value.includes('very active') || value.includes('hyper') || value.includes('hiper')) {
    return 'HYPERACTIVE';
  }

  // Fallback seguro
  return 'SEDENTARY';
};

// Função auxiliar para converter mês/ano para enum
const convertMonthOrYearToEnum = (monthOrYear: string): string => {
  if (!monthOrYear) return 'MONTH';
  const myLower = monthOrYear.toLowerCase();
  if (myLower.includes('mês') || myLower.includes('month')) {
    return 'MONTH';
  } else if (myLower.includes('ano') || myLower.includes('year')) {
    return 'YEAR';
  }
  return 'MONTH';
};

// Função auxiliar para converter acceptsSpecialNeeds para valores aceitos pelo backend
// Sempre retorna NONE para evitar problemas com o enum PetConditionEnum
const convertSpecialNeedsToEnum = (specialNeeds: string | string[]): string[] => {
  // Sempre retorna NONE independente do valor recebido
  return ['NONE'];
};

export const registerGuardianDefinitive = async (customerData: any) => {
  try {
    const apiUrl = BASE_URL || 'https://petmatch-back-end.onrender.com';
    console.log('URL da API:', `${apiUrl}/v1/customer/create`);
    console.log('Dados sendo enviados:', JSON.stringify(customerData, null, 2));
    console.log('Tipo de dados:', typeof customerData);
    console.log('Estrutura do payload:', Object.keys(customerData));
    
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
        
        if (errorData.message) {
          errorMessage = errorData.message;
        } else if (errorData.error) {
          errorMessage = errorData.error;
        } else if (errorData.details) {
          errorMessage = errorData.details;
        } else if (typeof errorData === 'string') {
          errorMessage = errorData;
        }
        
        if (errorData.errors) {
          console.error('Erros de validação:', JSON.stringify(errorData.errors, null, 2));
          errorMessage += ` - Detalhes: ${JSON.stringify(errorData.errors)}`;
        }
        
        console.error('Todos os campos do erro:', Object.keys(errorData));
        
      } catch (parseError) {
        console.error('Erro ao fazer parse da resposta de erro:', parseError);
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

// Função para construir o payload no formato correto
export const buildGuardianDefinitivePayload = (form: any): GuardianDefinitivePayload => {
  const nowIso = new Date().toISOString();
  
  // Validações básicas
  if (!form.customer?.name || !form.customer?.email || !form.customer?.password) {
    throw new Error('Dados básicos do usuário são obrigatórios (nome, email, senha)');
  }
  
  // Limpa e valida dados antes de construir o payload
  const cleanName = form.customer?.name?.trim() || "";
  const cleanEmail = form.customer?.email?.trim() || "";
  const cleanPassword = form.customer?.password || "";
  const cleanPhoto = cleanBase64Photo(form.customerInfo?.photo);
  
  console.log('Foto original:', form.customerInfo?.photo ? 'Presente' : 'Ausente');
  console.log('Foto limpa:', cleanPhoto ? 'Válida' : 'Inválida ou ausente');
  
  // Criando um payload mais simples para teste
  const payload = {
    id: "1",
    customerInfo: {
      id: "1",
      address: {
        street: convertEmptyToNull(form.address?.street) || "",
        number: convertEmptyToNull(form.address?.number) || 0,
        isApartment: form.address?.isApartment || false,
        apartmentNumber: convertEmptyToNull(form.address?.apartmentNumber) || "",
        apartmentBlock: convertEmptyToNull(form.address?.apartmentBlock) || "",
        neighborhood: convertEmptyToNull(form.address?.neighborhood) || "",
        city: convertEmptyToNull(form.address?.city) || "",
        state: convertEmptyToNull(form.address?.state) || "",
        zipCode: convertEmptyToNull(form.address?.zipCode) || ""
      },
      cpf: convertEmptyToNull(form.customerInfo?.cpf) ? form.customerInfo.cpf.replace(/\D/g, '') : "",
      phone: convertEmptyToNull(form.customerInfo?.phone) || "",
      photo: cleanPhoto || null,
      biography: convertEmptyToNull(form.customerInfo?.biography) || "",
      customer: {
        name: cleanName,
        email: cleanEmail,
        password: cleanPassword
      }
    },
    guardianDefinitiveFeatures: {
      id: "1",
      ownsOtherAnimals: !!form.features?.ownsOtherAnimals,
      hasBackyard: !!form.features?.hasBackyard,
      houseScreened: !!form.features?.houseScreened,
      workFromHome: !!form.features?.workFromHome,
      timeWithPet: form.features?.timeWithPet ?? 0,
      streetAccess: !!form.features?.streetAccess,
      hasPurchasingPowerToCastrate: !!form.features?.hasPurchasingPowerToCastrate,
      hasPurchasingPowerToVaccinate: !!form.features?.hasPurchasingPowerToVaccinate,
      hasPurchasingPowerToVeterinaryNeeds: !!form.features?.hasPurchasingPowerToVeterinaryNeeds
    },
    guardianDefinitiveWishes: {
      id: "1",
      petType: {
        active: true,
        createdAt: nowIso,
        createdBy: "system",
        updateAt: nowIso,
        updateBy: "system",
        id: "1",
        species: convertSpeciesToEnum(form.wishes?.petType?.species),
        breed: form.wishes?.petType?.breed ?? ""
      },
      petAge: {
        ageBetweenStart: form.wishes?.petAge?.ageBetweenStart ?? 0,
        ageBetweenEnd: form.wishes?.petAge?.ageBetweenEnd ?? 0,
        monthOrYear: convertMonthOrYearToEnum(form.wishes?.petAge?.monthOrYear)
      },
      size: form.wishes?.size && form.wishes.size.trim() !== "" ? form.wishes.size : 'NONE',
      temperament: form.wishes?.temperament && form.wishes.temperament.trim() !== "" ? form.wishes.temperament : 'NONE',
      activityLevel: form.wishes?.activityLevel && form.wishes.activityLevel.trim() !== "" 
        ? convertActivityLevelToEnum(form.wishes.activityLevel) 
        : 'NONE',
      goodWithKidsRequired: !!form.wishes?.goodWithKidsRequired,
      goodWithPetsRequired: !!form.wishes?.goodWithPetsRequired,
      neuteredOnly: !!form.wishes?.neuteredOnly,
      vaccinatedOnly: !!form.wishes?.vaccinatedOnly,
      grooming: !!form.wishes?.grooming,
      acceptsSpecialNeeds: convertSpecialNeedsToEnum(form.wishes?.acceptsSpecialNeeds),
      leashTrainedPreferred: !!form.wishes?.leashTrainedPreferred,
      apartmentFriendly: !!form.wishes?.apartmentFriendly,
      litterBoxTrainedPreferred: !!form.wishes?.litterBoxTrainedPreferred,
      indoorOnly: !!form.wishes?.indoorOnly
    }
  };
  
  console.log('Payload construído:', JSON.stringify(payload, null, 2));
  return payload;
};

// Função para construir o payload de edição no formato correto
export const buildEditCustomerPayload = (form: any, userId: string): any => {
  const nowIso = new Date().toISOString();
  
  // Validações básicas
  if (!form.customer?.name || !form.customer?.email) {
    throw new Error('Dados básicos do usuário são obrigatórios (nome, email)');
  }
  
  // Limpa e valida dados antes de construir o payload
  const cleanName = form.customer?.name?.trim() || "";
  const cleanEmail = form.customer?.email?.trim() || "";
  const cleanPassword = form.customer?.password || null; // Senha é opcional na edição
  const cleanPhoto = cleanBase64Photo(form.customerInfo?.photo);
  
  console.log('Foto original:', form.customerInfo?.photo ? 'Presente' : 'Ausente');
  console.log('Foto limpa:', cleanPhoto ? 'Válida' : 'Inválida ou ausente');
  
  // Log dos valores de wishes antes de construir o payload
  console.log('Valores de wishes recebidos:', {
    size: form.wishes?.size,
    temperament: form.wishes?.temperament,
    activityLevel: form.wishes?.activityLevel
  });
  
  // Criando payload para edição
  const payload = {
    id: userId,
    customerInfo: {
      address: {
        street: convertEmptyToNull(form.address?.street) || "",
        number: convertEmptyToNull(form.address?.number) || 0,
        isApartment: form.address?.isApartment || false,
        apartmentNumber: convertEmptyToNull(form.address?.apartmentNumber) || "",
        apartmentBlock: convertEmptyToNull(form.address?.apartmentBlock) || "",
        neighborhood: convertEmptyToNull(form.address?.neighborhood) || "",
        city: convertEmptyToNull(form.address?.city) || "",
        state: convertEmptyToNull(form.address?.state) || "",
        zipCode: convertEmptyToNull(form.address?.zipCode) || ""
      },
      cpf: convertEmptyToNull(form.customerInfo?.cpf) ? form.customerInfo.cpf.replace(/\D/g, '') : "",
      phone: convertEmptyToNull(form.customerInfo?.phone) || "",
      photo: cleanPhoto || null,
      biography: convertEmptyToNull(form.customerInfo?.biography) || "",
      customer: {
        name: cleanName,
        email: cleanEmail,
        ...(cleanPassword && { password: cleanPassword }) // Só inclui senha se foi fornecida
      }
    },
    guardianDefinitiveFeatures: {
      ownsOtherAnimals: !!form.features?.ownsOtherAnimals,
      hasBackyard: !!form.features?.hasBackyard,
      houseScreened: !!form.features?.houseScreened,
      workFromHome: !!form.features?.workFromHome,
      timeWithPet: form.features?.timeWithPet ?? 0,
      streetAccess: !!form.features?.streetAccess,
      hasPurchasingPowerToCastrate: !!form.features?.hasPurchasingPowerToCastrate,
      hasPurchasingPowerToVaccinate: !!form.features?.hasPurchasingPowerToVaccinate,
      hasPurchasingPowerToVeterinaryNeeds: !!form.features?.hasPurchasingPowerToVeterinaryNeeds
    },
    guardianDefinitiveWishes: {
      petType: {
        species: convertSpeciesToEnum(form.wishes?.petType?.species),
        breed: form.wishes?.petType?.breed ?? ""
      },
      petAge: {
        ageBetweenStart: form.wishes?.petAge?.ageBetweenStart ?? 0,
        ageBetweenEnd: form.wishes?.petAge?.ageBetweenEnd ?? 0,
        monthOrYear: convertMonthOrYearToEnum(form.wishes?.petAge?.monthOrYear)
      },
      size: form.wishes?.size && form.wishes.size.trim() !== "" ? form.wishes.size : 'NONE',
      temperament: form.wishes?.temperament && form.wishes.temperament.trim() !== "" ? form.wishes.temperament : 'NONE',
      activityLevel: form.wishes?.activityLevel && form.wishes.activityLevel.trim() !== "" 
        ? convertActivityLevelToEnum(form.wishes.activityLevel) 
        : 'NONE',
      goodWithKidsRequired: !!form.wishes?.goodWithKidsRequired,
      goodWithPetsRequired: !!form.wishes?.goodWithPetsRequired,
      neuteredOnly: !!form.wishes?.neuteredOnly,
      vaccinatedOnly: !!form.wishes?.vaccinatedOnly,
      grooming: !!form.wishes?.grooming,
      acceptsSpecialNeeds: convertSpecialNeedsToEnum(form.wishes?.acceptsSpecialNeeds),
      leashTrainedPreferred: !!form.wishes?.leashTrainedPreferred,
      apartmentFriendly: !!form.wishes?.apartmentFriendly,
      litterBoxTrainedPreferred: !!form.wishes?.litterBoxTrainedPreferred,
      indoorOnly: !!form.wishes?.indoorOnly
    }
  };
  
  console.log('Payload de edição construído:', JSON.stringify(payload, null, 2));
  return payload;
};

// Função para construir o payload do guardian-temporary
export const buildGuardianTemporaryPayload = (form: any): GuardianTemporaryPayload => {
  const nowIso = new Date().toISOString();
  
  // Validações básicas
  if (!form.customer?.name || !form.customer?.email || !form.customer?.password) {
    throw new Error('Dados básicos do usuário são obrigatórios (nome, email, senha)');
  }
  
  // Limpa e valida dados antes de construir o payload
  const cleanName = form.customer?.name?.trim() || "";
  const cleanEmail = form.customer?.email?.trim() || "";
  const cleanPassword = form.customer?.password || "";
  const cleanPhoto = cleanBase64Photo(form.customerInfo?.photo);
  
  console.log('Foto original:', form.customerInfo?.photo ? 'Presente' : 'Ausente');
  console.log('Foto limpa:', cleanPhoto ? 'Válida' : 'Inválida ou ausente');
  
  // Criando payload para guardian-temporary
  const payload = {
    id: "1",
    customerInfo: {
      id: "1",
      address: {
        street: convertEmptyToNull(form.address?.street) || "",
        number: convertEmptyToNull(form.address?.number) || 0,
        isApartment: form.address?.isApartment || false,
        apartmentNumber: convertEmptyToNull(form.address?.apartmentNumber) || "",
        apartmentBlock: convertEmptyToNull(form.address?.apartmentBlock) || "",
        neighborhood: convertEmptyToNull(form.address?.neighborhood) || "",
        city: convertEmptyToNull(form.address?.city) || "",
        state: convertEmptyToNull(form.address?.state) || "",
        zipCode: convertEmptyToNull(form.address?.zipCode) || ""
      },
      cpf: convertEmptyToNull(form.customerInfo?.cpf) ? form.customerInfo.cpf.replace(/\D/g, '') : "",
      phone: convertEmptyToNull(form.customerInfo?.phone) || "",
      photo: cleanPhoto || null,
      biography: convertEmptyToNull(form.customerInfo?.biography) || "",
      customer: {
        name: cleanName,
        email: cleanEmail,
        password: cleanPassword
      }
    },
    pets: [
      {
        id: "1",
        name: "",
        size: "SMALL",
        weight: 0,
        age: {
          ageBetweenStart: 0,
          ageBetweenEnd: 0,
          monthOrYear: "MONTH"
        },
        color: "",
        gender: "",
        info: {
          id: "1",
          vaccinated: false,
          neuteredSpayed: false,
          medicalHistory: "",
          temperament: "FRIENDLY",
          goodWithKids: false,
          goodWithPets: false,
          activityLevel: "SEDENTARY",
          guardianTemporary: {
            id: "1",
            address: {
              street: convertEmptyToNull(form.address?.street) || "",
              number: convertEmptyToNull(form.address?.number) || 0,
              isApartment: form.address?.isApartment || false,
              apartmentNumber: convertEmptyToNull(form.address?.apartmentNumber) || "",
              apartmentBlock: convertEmptyToNull(form.address?.apartmentBlock) || "",
              neighborhood: convertEmptyToNull(form.address?.neighborhood) || "",
              city: convertEmptyToNull(form.address?.city) || "",
              state: convertEmptyToNull(form.address?.state) || "",
              zipCode: convertEmptyToNull(form.address?.zipCode) || ""
            },
            cpf: convertEmptyToNull(form.customerInfo?.cpf) ? form.customerInfo.cpf.replace(/\D/g, '') : "",
            phone: convertEmptyToNull(form.customerInfo?.phone) || "",
            photo: cleanPhoto || null,
            biography: convertEmptyToNull(form.customerInfo?.biography) || "",
            customer: {
              name: cleanName,
              email: cleanEmail,
              password: cleanPassword
            }
          },
          description: "",
          photos: [],
          adoptionStatus: "PENDING",
          conditions: ["NONE"],
          city: "",
          neighborhood: ""
        },
        needs: {
          id: "1",
          specialFood: false,
          specialFeedingTime: false,
          needsBackyard: false,
          constantPresence: false,
          houseScreened: false,
          needsBeWithOtherAnimals: false,
          needsBeTheOnlyAnimal: false,
          hasSpecialCare: false,
          haveIllnesses: false,
          needsToBeCastrated: false,
          needsSpecialVeterinaryCare: false,
          needsWalks: false,
          needsToys: false,
          grooming: false,
          specialCareInstructions: ""
        },
        type: {
          id: "1",
          species: "DOG",
          breed: ""
        },
        specialNeeds: ["NONE"],
        photos: [],
        score: 0
      }
    ]
  };
  
  console.log('Payload guardian-temporary construído:', JSON.stringify(payload, null, 2));
  return payload;
};

// Mantendo as funções antigas para compatibilidade (deprecated)
export const registerCustomer = async (customerData: any, userType: 'temporary' | 'adopter' = 'adopter') => {
  console.warn('registerCustomer está deprecated. Use registerGuardianDefinitive ou registerGuardianTemporary.');
  
  if (userType === 'temporary') {
    return registerGuardianTemporary(customerData);
  } else {
    return registerGuardianDefinitive(customerData);
  }
};

export const registerGuardianTemporary = async (customerData: any) => {
  try {
    const apiUrl = BASE_URL || 'https://petmatch-back-end.onrender.com';
    console.log('URL da API:', `${apiUrl}/v1/guardian-temporary/create`);
    console.log('Dados sendo enviados:', JSON.stringify(customerData, null, 2));
    console.log('Tipo de dados:', typeof customerData);
    console.log('Estrutura do payload:', Object.keys(customerData));
    
    const token = localStorage.getItem('token');
    const response = await fetch(`${apiUrl}/v1/guardian-temporary/create`, {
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
        
        if (errorData.message) {
          errorMessage = errorData.message;
        } else if (errorData.error) {
          errorMessage = errorData.error;
        } else if (errorData.details) {
          errorMessage = errorData.details;
        } else if (typeof errorData === 'string') {
          errorMessage = errorData;
        }
        
        if (errorData.errors) {
          console.error('Erros de validação:', JSON.stringify(errorData.errors, null, 2));
          errorMessage += ` - Detalhes: ${JSON.stringify(errorData.errors)}`;
        }
        
        console.error('Todos os campos do erro:', Object.keys(errorData));
        
      } catch (parseError) {
        console.error('Erro ao fazer parse da resposta de erro:', parseError);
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
    console.error('Erro ao cadastrar guardian-temporary:', error);
    throw error;
  }
};

// Load guardian definitive by id
export const loadGuardianDefinitiveById = async (id: string) => {
  const apiUrl = BASE_URL || 'https://petmatch-back-end.onrender.com';
  const response = await fetch(`${apiUrl}/v1/customer/find/${id}`, {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
  });
  if (!response.ok) {
    throw new Error(`Erro ${response.status}: ${response.statusText}`);
  }
  const data = await response.json();
  console.log('Dados retornados pelo backend:', data);
  console.log('Estrutura guardianDefinitiveWishes:', data?.guardianDefinitiveWishes);
  return data;
};

// Edit customer profile
export const editCustomer = async (customerData: any) => {
  try {
    const apiUrl = BASE_URL || 'https://petmatch-back-end.onrender.com';
    console.log('URL da API:', `${apiUrl}/v1/customer/edit`);
    console.log('Dados sendo enviados:', JSON.stringify(customerData, null, 2));
    
    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');
    
    if (!token || !userId) {
      throw new Error('Token de autenticação ou ID do usuário não encontrado');
    }

    const response = await fetch(`${apiUrl}/v1/customer/edit`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({
        ...customerData,
        id: userId
      }),
    });

    console.log('Status da resposta:', response.status);

    if (!response.ok) {
      let errorMessage = `Erro ${response.status}: ${response.statusText}`;
      
      try {
        const errorData = await response.json();
        console.error('Dados completos do erro:', JSON.stringify(errorData, null, 2));
        
        if (errorData.message) {
          errorMessage = errorData.message;
        } else if (errorData.error) {
          errorMessage = errorData.error;
        } else if (errorData.details) {
          errorMessage = errorData.details;
        } else if (typeof errorData === 'string') {
          errorMessage = errorData;
        }
        
        if (errorData.errors) {
          console.error('Erros de validação:', JSON.stringify(errorData.errors, null, 2));
          errorMessage += ` - Detalhes: ${JSON.stringify(errorData.errors)}`;
        }
        
      } catch (parseError) {
        console.error('Erro ao fazer parse da resposta de erro:', parseError);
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
    console.error('Erro ao editar usuário:', error);
    throw error;
  }
};

// Delete customer profile
export const deleteCustomer = async (userId: string) => {
  try {
    const apiUrl = BASE_URL || 'https://petmatch-back-end.onrender.com';
    console.log('URL da API:', `${apiUrl}/v1/customer/delete/${userId}`);
    
    const token = localStorage.getItem('token');
    
    if (!token) {
      throw new Error('Token de autenticação não encontrado');
    }

    const response = await fetch(`${apiUrl}/v1/customer/delete/${userId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    console.log('Status da resposta:', response.status);

    if (!response.ok) {
      let errorMessage = `Erro ${response.status}: ${response.statusText}`;
      
      try {
        const errorData = await response.json();
        console.error('Dados completos do erro:', JSON.stringify(errorData, null, 2));
        
        if (errorData.message) {
          errorMessage = errorData.message;
        } else if (errorData.error) {
          errorMessage = errorData.error;
        } else if (errorData.details) {
          errorMessage = errorData.details;
        } else if (typeof errorData === 'string') {
          errorMessage = errorData;
        }
        
        if (errorData.errors) {
          console.error('Erros de validação:', JSON.stringify(errorData.errors, null, 2));
          errorMessage += ` - Detalhes: ${JSON.stringify(errorData.errors)}`;
        }
        
      } catch (parseError) {
        console.error('Erro ao fazer parse da resposta de erro:', parseError);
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

    // Para DELETE com sucesso (204 No Content), não há corpo na resposta
    if (response.status === 204) {
      console.log('Usuário excluído com sucesso (204 No Content)');
      return { success: true, message: 'Usuário excluído com sucesso' };
    }

    // Para outras respostas de sucesso, tenta fazer parse do JSON se houver
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      try {
        const data = await response.json();
        return data;
      } catch (parseError) {
        console.warn('Resposta não é JSON válido, retornando sucesso genérico');
        return { success: true, message: 'Operação realizada com sucesso' };
      }
    }

    // Se não há conteúdo ou não é JSON, retorna sucesso genérico
    return { success: true, message: 'Operação realizada com sucesso' };
  } catch (error) {
    console.error('Erro ao excluir usuário:', error);
    throw error;
  }
};

// Função para verificar se email já existe
export const checkEmailExists = async (email: string): Promise<boolean> => {
  try {
    const apiUrl = BASE_URL || 'https://petmatch-back-end.onrender.com';
    const url = `${apiUrl}/v1/customer/exists-email/${encodeURIComponent(email)}`;
    
    console.log('[checkEmailExists] Verificando email:', email);
    console.log('[checkEmailExists] URL da API:', url);
    
    const response = await fetch(url, {
      method: 'GET',
      headers: { 'Accept': 'application/json' },
    });
    
    console.log('[checkEmailExists] Status da resposta:', response.status);
    console.log('[checkEmailExists] Headers da resposta:', Object.fromEntries(response.headers.entries()));
    
    if (!response.ok) {
      console.error('[checkEmailExists] Erro na resposta:', response.status, response.statusText);
      throw new Error(`Erro ${response.status}: ${response.statusText}`);
    }
    
    const data = await response.json();
    console.log('[checkEmailExists] Dados brutos da resposta:', data);
    console.log('[checkEmailExists] Tipo de data:', typeof data);
    console.log('[checkEmailExists] data.exists:', data.exists);
    console.log('[checkEmailExists] data.exists === true:', data.exists === true);
    console.log('[checkEmailExists] data.exists === false:', data.exists === false);
    console.log('[checkEmailExists] Boolean(data.exists):', Boolean(data.exists));
    
    // Verificar diferentes possibilidades de resposta
    let result = false;
    if (typeof data.exists === 'boolean') {
      result = data.exists;
    } else if (typeof data === 'boolean') {
      result = data;
    } else if (typeof data === 'string') {
      result = data.toLowerCase() === 'true';
    } else if (typeof data === 'number') {
      result = data === 1;
    }
    
    console.log('[checkEmailExists] Resultado final:', result);
    console.log('[checkEmailExists] Email existe?', result ? 'SIM' : 'NÃO');
    
    return result;
  } catch (error) {
    console.error('[checkEmailExists] Erro ao verificar email:', error);
    throw error;
  }
};

// Função para verificar se CPF já existe
export const checkCpfExists = async (cpf: string): Promise<boolean> => {
  try {
    // Remove formatação do CPF (pontos e traços)
    const cleanCpf = cpf.replace(/\D/g, '');
    
    const apiUrl = BASE_URL || 'https://petmatch-back-end.onrender.com';
    const url = `${apiUrl}/v1/customer/exists-cpf/${encodeURIComponent(cleanCpf)}`;
    
    console.log('[checkCpfExists] Verificando CPF:', cpf);
    console.log('[checkCpfExists] CPF limpo (apenas números):', cleanCpf);
    console.log('[checkCpfExists] URL da API:', url);
    
    const response = await fetch(url, {
      method: 'GET',
      headers: { 'Accept': 'application/json' },
    });
    
    console.log('[checkCpfExists] Status da resposta:', response.status);
    console.log('[checkCpfExists] Headers da resposta:', Object.fromEntries(response.headers.entries()));
    
    if (!response.ok) {
      console.error('[checkCpfExists] Erro na resposta:', response.status, response.statusText);
      throw new Error(`Erro ${response.status}: ${response.statusText}`);
    }
    
    const data = await response.json();
    console.log('[checkCpfExists] Dados brutos da resposta:', data);
    console.log('[checkCpfExists] Tipo de data:', typeof data);
    console.log('[checkCpfExists] data.exists:', data.exists);
    console.log('[checkCpfExists] data.exists === true:', data.exists === true);
    console.log('[checkCpfExists] data.exists === false:', data.exists === false);
    console.log('[checkCpfExists] Boolean(data.exists):', Boolean(data.exists));
    
    // Verificar diferentes possibilidades de resposta
    let result = false;
    if (typeof data.exists === 'boolean') {
      result = data.exists;
    } else if (typeof data === 'boolean') {
      result = data;
    } else if (typeof data === 'string') {
      result = data.toLowerCase() === 'true';
    } else if (typeof data === 'number') {
      result = data === 1;
    }
    
    console.log('[checkCpfExists] Resultado final:', result);
    console.log('[checkCpfExists] CPF existe?', result ? 'SIM' : 'NÃO');
    
    return result;
  } catch (error) {
    console.error('[checkCpfExists] Erro ao verificar CPF:', error);
    throw error;
  }
};