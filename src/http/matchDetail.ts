

export interface MatchDetail {
  id: string;
  petId: string;
  compatibility: number;
  name: string;
  size: string;
  weight: string;
  age: {
    ageBetweenStart: number;
    ageBetweenEnd: number;
    monthOrYear: string;
  };
  color: string;
  gender: string;
  type: {
    species: string;
    breed: string;
  };
  needs: Record<string, any>;
  info: Record<string, any>;
  photos: string[];
  specialNeeds: string[];
  guardianTemporary: {
    id: string;
    name: string;
    bio: string;
    phone: string;
    photo: string;
  };
}

export async function fetchMatchDetail(matchId: string): Promise<MatchDetail> {
  const token = localStorage.getItem('token');
  const url = `${import.meta.env.VITE_API_URL || 'https://petmatch-back-end.onrender.com'}/v1/match/detail/${matchId}`;
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!response.ok) throw new Error('Erro ao buscar detalhes do match');
  return await response.json();
}
