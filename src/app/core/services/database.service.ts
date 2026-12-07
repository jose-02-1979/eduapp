import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import type {
  SQLiteDBConnection} from '@capacitor-community/sqlite';
import {
  CapacitorSQLite,
  SQLiteConnection
} from '@capacitor-community/sqlite';

@Injectable({ providedIn: 'root' })
export class DatabaseService {
  private readonly NOMBRE = 'eduapp';
  private sqlite = new SQLiteConnection(CapacitorSQLite);
  private db!: SQLiteDBConnection;
  private listo: Promise<void> | null = null;

  /** Abre la base una sola vez y crea las tablas si no existen */
  iniciar(): Promise<void> {
    if (!this.listo) this.listo = this.abrir();
    return this.listo;
  }

  private async abrir() {
    const existe = (await this.sqlite.isConnection(this.NOMBRE, false)).result;
    this.db = existe
      ? await this.sqlite.retrieveConnection(this.NOMBRE, false)
      : await this.sqlite.createConnection(this.NOMBRE, false, 'no-encryption', 1, false);

    await this.db.open();

    await this.db.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        correo TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        fecha_registro TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS access_log (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        fecha TEXT NOT NULL,
        plataforma TEXT NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id)
      );
      CREATE TABLE IF NOT EXISTS settings (
        user_id INTEGER PRIMARY KEY,
        color TEXT NOT NULL DEFAULT '#3880ff',
        fuente TEXT NOT NULL DEFAULT 'Arial',
        tamano INTEGER NOT NULL DEFAULT 16,
        alto_contraste INTEGER NOT NULL DEFAULT 0,
        FOREIGN KEY (user_id) REFERENCES users(id)
      );
    `);
    await this.guardarWeb();
  }

  /** Consulta (SELECT) */
  async consultar<T>(sql: string, valores: any[] = []): Promise<T[]> {
    await this.iniciar();
    const res = await this.db.query(sql, valores);
    return (res.values ?? []) as T[];
  }

  /** Escritura (INSERT / UPDATE / DELETE) */
  async ejecutar(sql: string, valores: any[] = []) {
    await this.iniciar();
    const res = await this.db.run(sql, valores);
    await this.guardarWeb();
    return res;
  }

  /** En el navegador, la base vive en IndexedDB y hay que guardarla */
  private async guardarWeb() {
    if (Capacitor.getPlatform() === 'web') {
      await this.sqlite.saveToStore(this.NOMBRE);
    }
  }
}