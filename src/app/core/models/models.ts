export interface User {
  id: number;
  nombre: string;
  correo: string;
  password: string;
  fecha_registro: string;
}

export interface AccessLog {
  id: number;
  user_id: number;
  nombre: string;
  correo: string;
  fecha: string;
  plataforma: string;
}

export interface UserSettings {
  user_id: number;
  color: string;
  fuente: string;
  tamano: number;
  alto_contraste: number;
}