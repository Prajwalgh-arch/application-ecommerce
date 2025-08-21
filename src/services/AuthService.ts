import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private isLoggedInSubject = new BehaviorSubject<boolean>(!!localStorage.getItem('authToken'));
  isLoggedIn$ = this.isLoggedInSubject.asObservable();

  private usernameSubject = new BehaviorSubject<string | null>(localStorage.getItem('username'));
  username$ = this.usernameSubject.asObservable();

  constructor() {}

  login(name: string) {
    localStorage.setItem('authToken', 'sample_token_123');
    localStorage.setItem('username', name);
    this.isLoggedInSubject.next(true);
    this.usernameSubject.next(name);
  }

  logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('username');
    this.isLoggedInSubject.next(false);
    this.usernameSubject.next(null);
  }


  getUserName(): string | null {
    return this.usernameSubject.value;
  }
}
