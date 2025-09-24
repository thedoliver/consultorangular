export type Role = 'ADMIN' | 'USER';

export interface User {
  email: string;
  name: string;
  role: Role;
  token: string; // mock
}
