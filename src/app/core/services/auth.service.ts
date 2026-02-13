import { Injectable, signal, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FakeDataService } from './fake-data.service';
import { User, LoginRequest, RegisterRequest, AuthResponse } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly STORAGE_KEY = 'auth_token';
  private readonly USER_STORAGE_KEY = 'current_user';

  isAuthenticated = signal<boolean>(false);
  currentUser = signal<User | null>(null);

  constructor(
    private fakeData: FakeDataService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    if (isPlatformBrowser(this.platformId)) {
      this.loadUserFromStorage();
    }
  }

  login(credentials: LoginRequest): AuthResponse | null {
    // Fake login - accept any email/password
    const user: User = {
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      email: credentials.email
    };

    const token = this.generateToken();
    this.setAuth(user, token);
    return { token, user };
  }

  register(data: RegisterRequest): AuthResponse | null {
    const user: User = {
      id: Date.now(),
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email
    };

    const token = this.generateToken();
    this.setAuth(user, token);
    return { token, user };
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.STORAGE_KEY);
      localStorage.removeItem(this.USER_STORAGE_KEY);
    }
    this.isAuthenticated.set(false);
    this.currentUser.set(null);
    this.fakeData.setCurrentUser(null);
  }

  private setAuth(user: User, token: string): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.STORAGE_KEY, token);
      localStorage.setItem(this.USER_STORAGE_KEY, JSON.stringify(user));
    }
    this.isAuthenticated.set(true);
    this.currentUser.set(user);
    this.fakeData.setCurrentUser(user);
  }

  private loadUserFromStorage(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const token = localStorage.getItem(this.STORAGE_KEY);
    const userStr = localStorage.getItem(this.USER_STORAGE_KEY);

    if (token && userStr) {
      try {
        const user = JSON.parse(userStr) as User;
        this.isAuthenticated.set(true);
        this.currentUser.set(user);
        this.fakeData.setCurrentUser(user);
      } catch {
        this.logout();
      }
    }
  }

  private generateToken(): string {
    return 'fake_jwt_token_' + Date.now();
  }
}
