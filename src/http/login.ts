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
  // Decodifica o JWT para extrair e persistir o userId (quando disponível)
  try {
    const payloadPart = body.token.split('.')[1];
    if (payloadPart) {
      const base64 = payloadPart.replace(/-/g, '+').replace(/_/g, '/');
      const json = decodeURIComponent(atob(base64).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));
      const payload = JSON.parse(json);
      const possibleId = payload.sub || payload.id || payload.userId || payload.customerId;
      if (possibleId) {
        localStorage.setItem('userId', String(possibleId));
      }
    }
  } catch (e) {
    console.warn('Não foi possível decodificar o token para obter userId', e);
  }
  return body.token;
};

const token = localStorage.getItem('token');
