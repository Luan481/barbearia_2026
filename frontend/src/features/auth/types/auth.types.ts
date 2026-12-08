export interface LoginCredentials {
  email: string;
  senha: string;
}

export interface Session {
  id?: string;
  nome: string;
  email: string;
  tipo: string;
  token: string;
}
