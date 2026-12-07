import { Injectable, inject } from '@angular/core';
import { Capacitor } from '@capacitor/core';

import { AccessLog, User } from '../models/models';
import { DatabaseService } from './database.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private db = inject(DatabaseService);
  usuarioActual: User | null = null;

  constructor() {
    const guardado = sessionStorage.getItem('usuario');
    if (guardado) this.usuarioActual = JSON.parse(guardado);
  }

  /** ¿Ya hay alguien registrado? */
  async hayUsuarios(): Promise<boolean> {
    const filas = await this.db.consultar<{ total: number }>('SELECT COUNT(*) AS total FROM users');
    return (filas[0]?.total ?? 0) > 0;
  }

  /** Registro (se usa una sola vez por persona) */
  async registrar(nombre: string, correo: string, password: string): Promise<string | null> {
    const existe = await this.db.consultar('SELECT id FROM users WHERE correo = ?', [correo.toLowerCase().trim()]);
    if (existe.length > 0) return 'Ese correo ya está registrado. Inicie sesión.';

    const fecha = new Date().toISOString();
    const res = await this.db.ejecutar(
      'INSERT INTO users (nombre, correo, password, fecha_registro) VALUES (?, ?, ?, ?)',
      [nombre.trim(), correo.toLowerCase().trim(), password, fecha],
    );
    const id = res.changes?.lastId as number;
    await this.db.ejecutar('INSERT INTO settings (user_id) VALUES (?)', [id]);
    return null;
  }

  /** Login: valida y guarda el acceso en access_log */
  async iniciarSesion(correo: string, password: string): Promise<string | null> {
    const filas = await this.db.consultar<User>(
      'SELECT * FROM users WHERE correo = ? AND password = ?',
      [correo.toLowerCase().trim(), password],
    );
    if (filas.length === 0) return 'Correo o contraseña incorrectos.';

    this.usuarioActual = filas[0];
    sessionStorage.setItem('usuario', JSON.stringify(filas[0]));
    await this.db.ejecutar('INSERT INTO access_log (user_id, fecha, plataforma) VALUES (?, ?, ?)', [
      filas[0].id,
      new Date().toISOString(),
      Capacitor.getPlatform(),
    ]);
    return null;
  }

  cerrarSesion(): void {
    this.usuarioActual = null;
    sessionStorage.removeItem('usuario');
  }

  /** Historial de conexiones: quién, cuándo y desde dónde */
  historial(): Promise<AccessLog[]> {
    return this.db.consultar<AccessLog>(
      `SELECT a.id, a.user_id, u.nombre, u.correo, a.fecha, a.plataforma
       FROM access_log a JOIN users u ON u.id = a.user_id
       ORDER BY a.id DESC`,
    );
  }
}