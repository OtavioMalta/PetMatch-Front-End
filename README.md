# PetMatch-Front-End

---

## **1. Visão Geral**

PetMatch é uma aplicação web para adoção, cadastro e gerenciamento de pets, perfis de usuários (adotantes e guardiões), e funcionalidades de matching entre pets e pessoas. Utiliza Vue.js, Vuex, Vite, TailwindCSS e integra com um backend RESTful.

---

## **2. Arquitetura**

- **Frontend:** Vue.js + Vuex + Vite
- **Estilização:** TailwindCSS
- **Gerenciamento de Estado:** Vuex (modules: user, pets)
- **Integração Backend:** REST API (endpoints `/v1/*`)
- **Componentização:** UI modular (inputs, selects, buttons, skeletons, etc.)
- **Views:** Cada página principal é um arquivo `.vue` em views

---

## **3. Principais Funcionalidades**

- Cadastro e edição de pets (com upload de fotos)
- Cadastro e edição de perfis de usuário (adotante/guardião)
- Visualização de pets disponíveis
- Matching entre pets e usuários
- Chat entre usuários
- Notificações
- Autenticação e controle de sessão
- Filtros e busca de pets
- Gerenciamento de necessidades especiais, condições e características dos pets

---

## **4. Endpoints e Integração com Backend**

### Pets

- `GET /v1/pet/random?page={page}&userId={userId}`
    
    Carrega pets aleatórios para o usuário.
    
- `GET /v1/pet/user/{userId}`
    
    Carrega pets cadastrados pelo usuário.
    
- `GET /v1/pet/detail/{petId}`
    
    Busca detalhes de um pet.
    
- `POST /v1/pet/create`
    
    Cria um novo pet (dados + fotos via FormData).
    
- `PUT|POST /v1/pet/edit/{petId}`
    
    Edita dados e fotos do pet (dados + fotos via FormData).
    
- `DELETE /v1/pet/delete/{petId}`
    
    Exclui um pet.
    
- `POST /v1/pet/upload-photos/{petId}`
    
    (Descontinuado) Upload de fotos separadamente.
    

### Usuário/Guardião

- `POST /v1/customer/create`
    
    Cria perfil de usuário.
    
- `PUT /v1/customer/edit`
    
    Edita perfil de usuário.
    
- `DELETE /v1/customer/delete/{userId}`
    
    Exclui perfil de usuário.
    

### Match

- `GET /v1/match/user/{userId}`
    
    Busca matches do usuário.
    
- `GET /v1/match/pet/{petId}`
    
    Busca matches do pet.
    
- `GET /v1/match/detail/{matchId}`
    
    Busca detalhes do match.
    

---

## **5. Estrutura de Dados (Interfaces/Classes)**

### Pet

```jsx
export default interface Pet {
  id: string;
  name: string;
  photo?: string;
  size: string; // NONE | SMALL | MEDIUM | LARGE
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
```

### Age

```tsx
interface Age {
  ageBetweenStart: number;
  ageBetweenEnd: number;
  monthOrYear?: string; // MONTH | YEAR
}
```

### Type

```tsx
interface Type {
  id?: string;
  species: string; // DOG | CAT | BIRD | RABBIT | HAMSTER | FISH | OTHER
  breed: string;
}
```

### Needs

```tsx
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
```

### Info

```tsx
interface Info {
  id?: string;
  vaccinated: boolean;
  neuteredSpayed: boolean;
  medicalHistory: string;
  temperament: string; // Enum
  goodWithKids: boolean;
  goodWithPets: boolean;
  activityLevel: string; // Enum
  guardianTemporary: GuardianTemporary;
  description: string;
  photos: any[]; // URLs ou base64
  adoptionStatus: string; // PENDING | ADOPTED | UNAVAILABLE
  conditions: string[]; // Enum
  city: string;
  neighborhood: string;
}
```

### GuardianTemporary

```tsx
interface GuardianTemporary {
  id: string;
}
```

### Usuário

```tsx
export interface UserData {
  id: string;
  customer?: { name: string; email: string; };
  customerInfo?: { address?: Address; biography?: string; phone?: string; photo?: string; };
  guardianDefinitiveFeatures?: Features;
  guardianDefinitiveWishes?: Wishes;
}
```

---

## **6. Principais Métodos e Fluxos**

### Pet

- loadPets(page, userId?): Carrega pets aleatórios.
- createPet(pet, files): Cria pet com fotos.
- updatePet(petId, pet, files): Edita pet e fotos.
- deletePet(petId): Exclui pet.
- uploadPetPhotos(petId, files): (Descontinuado) Upload de fotos separadas.

### Usuário

- editCustomer(customerData): Edita perfil.
- deleteCustomer(userId): Exclui perfil.

### Match

- fetchUserMatches(userId): Busca matches do usuário.
- fetchPetMatches(petId): Busca matches do pet.
- fetchMatchDetail(matchId): Busca detalhes do match.

---

## **7. Componentes e Views**

- **Views:**
    - **HomeView:** Página inicial após login, exibe pets disponíveis para adoção e ações rápidas.
    - **LoginView:** Tela de autenticação do usuário.
    - **RegisterView / RegisterView2:** Telas de cadastro de usuário (adotante ou guardião).
    - **RegisterPetView:** Formulário para cadastro de um novo pet, incluindo fotos e características.
    - **EditPetView:** Permite editar dados e fotos de um pet já cadastrado.
    - **EditProfileView:** Permite editar dados do perfil do usuário, incluindo preferências e informações pessoais.
    - **PetDetailView:** Exibe detalhes completos de um pet, incluindo fotos, necessidades e status de adoção.
    - **ProfileView:** Exibe o perfil do usuário logado, seus pets e informações pessoais.
    - **NotificationsView:** Lista de notificações recebidas pelo usuário (ex: novos matches, mensagens).
    - **ChatsView:** Tela de conversas entre usuários (adotantes e guardiões).
    - **MatchDetailView:** Exibe detalhes de um match entre usuário e pet.
    - **SearchView:** Permite buscar pets por filtros e critérios diversos.
- **Componentes UI:**
    - **Button:** Botão estilizado reutilizável.
    - **Input:** Campo de entrada de texto ou número.
    - **Select:** Componente de seleção (dropdown) com opções customizadas.
    - **Checkbox:** Caixa de seleção para booleanos.
    - **Skeleton:** Placeholder animado para carregamento de conteúdo.
    - **NotificationCard:** Card para exibir notificações individuais.
    - **HeaderComponent:** Cabeçalho fixo com logo e navegação.
    - **NavBarComponent:** Barra de navegação inferior para acesso rápido às principais páginas.

---

## **8. Store (Vuex)**

- **Modules:**
    - **user:** Gerencia o estado do usuário logado, incluindo dados pessoais, autenticação, cache, ações de atualização e limpeza. Permite centralizar o controle de sessão e perfil.
    - **pets:** Gerencia a lista de pets cadastrados, estado de carregamento, cache, ações de busca, edição e remoção. Facilita o acesso e manipulação dos dados dos pets em toda a aplicação.

---

## **9. Composables**

• **useUserData:** Composable para acessar, atualizar e limpar dados do usuário, com cache inteligente e integração com Vuex. Facilita o acesso reativo ao estado do usuário em qualquer componente.

---

## **10. Utilitários**

- utils.ts: Funções utilitárias para classes CSS.
- states.ts: Lista de estados brasileiros.

---

## **11. Fluxo de Usuário**

1. **Cadastro/Login:** Usuário se cadastra ou faz login.
2. **Cadastro de Pet:** Usuário pode cadastrar pets, incluindo fotos.
3. **Edição de Pet:** Usuário pode editar dados e fotos do pet.
4. **Busca/Match:** Usuário pode buscar pets, visualizar detalhes e realizar match.
5. **Chat/Notificações:** Usuário pode conversar e receber notificações.
6. **Edição de Perfil:** Usuário pode editar seu perfil e preferências.

---

## **12. Glossário de Enums e Campos**

- **Tamanhos:** NONE, SMALL, MEDIUM, LARGE
- **Espécies:** DOG, CAT, BIRD, RABBIT, HAMSTER, FISH, OTHER
- **Temperamentos:** FRIENDLY, PLAYFUL, CALM, SHY, INDEPENDENT, AFFECTIONATE, CURIOUS, ANXIOUS, AGGRESSIVE, PROTECTIVE, HIGH_ENERGY, GENTLE, STUBBORN, VOCAL, ADAPTABLE, WARY_OF_STRANGERS, GOOD_WITH_KIDS, GOOD_WITH_PETS, SKITTISH, LAZY
- **Nível de Atividade:** NONE, SEDENTARY, LIGHT, MODERATE, HIGH, HYPERACTIVE
- **Status de Adoção:** PENDING, ADOPTED, UNAVAILABLE
- **Condições:** NONE, BLIND, MISSING_LEG_FRONT, MISSING_LEG_REAR, AMPUTEE, PARAPLEGIC, QUADRIPLEGIC, WHEELCHAIR_DEPENDENT, CHRONIC_KIDNEY_DISEASE, KIDNEY_FAILURE, KIDNEY_STONES, URINARY_TRACT_INFECTION, PROTEINURIA, HEART_MURMUR, CONGESTIVE_HEART_FAILURE, CARDIOMYOPATHY, HEARTWORM_DISEASE, HYPERTENSION, ARTHRITIS, DIABETES, HYPOTHYROIDISM, DENTAL_DISEASE, INCONTINENCE, DISABLED, CHRONIC_ILLNESS, OTHER
