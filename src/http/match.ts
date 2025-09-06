import { BASE_URL } from './api';

export interface MatchPet {
  id: string;
  name: string;
  photo?: string;
  bio?: string;
}

export interface Match {
  id: string;
  userId: string;
  pet: MatchPet;
  compatibility: number;
}

export async function fetchUserMatches(userId: string): Promise<Match[]> {
  const token = localStorage.getItem('token');
  const url = `${BASE_URL}/v1/match/user/${userId}`;
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });
  if (!response.ok) return [];
  const data = await response.json();
  return Array.isArray(data) ? data : [];
}

export interface MatchUser {
  id: string;
  name: string;
  bio?: string;
  photo?: string;
  phone?: string;
}

export interface PetMatch {
  id: string;
  petId: string;
  user: MatchUser;
  compatibility: number;
}

export async function fetchPetMatches(petId: string): Promise<PetMatch[]> {
  const token = localStorage.getItem('token');
  const url = `${BASE_URL}/v1/match/pet/${petId}`;
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });
  if (!response.ok) return [];
  const data = await response.json();
  return Array.isArray(data) ? data : [];
}
