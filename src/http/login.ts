import { BASE_URL } from "./api";
import { loadPets } from '@/http/pet';

export interface BasicCredentials {
  email: string;
  password: string;
}

export type JwtToken = string;
export type APICredentials = BasicCredentials | JwtToken;

export const loginWithCredentials = async (
  credentials: BasicCredentials
): Promise<JwtToken> => {
  const url = `${BASE_URL}/auth/login`;
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      "email": credentials.email,
      "password": credentials.password
    }),
  });

  if (response.status === 401) {
    throw new Error("Usuário ou senha incorretos.");
  } else if (response.status >= 500) {
    throw new Error("Houve um erro inesperado!");
  }

  const body: { token: string } = await response.json();
  console.log("Resposta da API:", body);
  localStorage.setItem('token', body.token);
  console.log("Token salvo no localStorage:", body.token);
  // Salva diretamente o userId retornado pela API, se disponível
  if ('userId' in body && body.userId) {
    localStorage.setItem('userId', String(body.userId));
    console.log("userId salvo no localStorage:", body.userId);
  }
  return body.token;
};

const token = localStorage.getItem('token');
