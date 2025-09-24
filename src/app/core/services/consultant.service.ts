import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Consultant } from '../models/consultant.model';

@Injectable({ providedIn: 'root' })
export class ConsultantService {
  private _data: Consultant[] = [
    { id: 1, name: 'Denis Machado', speciality: 'DevOps',   rate: 180, active: true },
    { id: 2, name: 'Kaiam Raimund', speciality: 'Titcher', rate: 200, active: true },
    { id: 3, name: 'Angelina Jolie',  speciality: 'UX',     rate: 160, active: false },
  ];
  private _seq = 4;

  private _list$ = new BehaviorSubject<Consultant[]>([...this._data]);
  list$ = this._list$.asObservable();

  private sync() { this._list$.next([...this._data]); }

  add(c: Omit<Consultant, 'id'>) {
    this._data.push({ ...c, id: this._seq++ });
    this.sync();
  }

  update(id: number, changes: Partial<Consultant>) {
    const i = this._data.findIndex(x => x.id === id);
    if (i >= 0) { this._data[i] = { ...this._data[i], ...changes }; this.sync(); }
  }

  remove(id: number) {
    this._data = this._data.filter(x => x.id !== id);
    this.sync();
  }

  getById(id: number): Consultant | undefined {
    return this._data.find(x => x.id === id);
  }
}
