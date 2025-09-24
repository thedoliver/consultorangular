import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly KEY = 'app_user';
  private _user$ = new BehaviorSubject<User | null>(this.readFromStorage());

  user$ = this._user$.asObservable();

  private readFromStorage(): User | null {
    const raw = localStorage.getItem(this.KEY);
    return raw ? JSON.parse(raw) as User : null;
  }

  private writeToStorage(user: User | null) {
    if (user) localStorage.setItem(this.KEY, JSON.stringify(user));
    else localStorage.removeItem(this.KEY);
  }

  login(email: string, password: string): Observable<User> {
    // MOCK DB
    const db = [
      { email: 'admin@empresa.com', password: 'admin123', name: 'Admin', role: 'ADMIN' as const },
      { email: 'user@empresa.com',  password: 'user123',  name: 'Usuário', role: 'USER' as const },
    ];

    const found = db.find(u => u.email === email && u.password === password);
    if (!found) throw new Error('Credenciais inválidas');

    const user: User = { email: found.email, name: found.name, role: found.role, token: crypto.randomUUID() };
    this._user$.next(user);
    this.writeToStorage(user);
    return of(user);
  }

  logout() {
    this._user$.next(null);
    this.writeToStorage(null);
  }

  get current(): User | null {
    return this._user$.value;
  }

  isLoggedIn(): boolean {
    return !!this.current;
  }

  isAdmin(): boolean {
    return this.current?.role === 'ADMIN';
  }
}
