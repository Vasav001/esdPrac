import { Injectable } from '@angular/core';
import { User } from './models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  users: User[] = [];

  register(user: User) : boolean {
    const exist = this.users.find(u => user.name === u.name);
    if(exist) return false;
    this.users.push(user);
    return true;
  }

  login(name: string, password: string) : boolean {
    const exist = this.users.find(u => u.name === name);
    if(!exist) return false;
    if(exist.password === password)
    return true;
    return false;
  }
}
