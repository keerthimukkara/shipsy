import { User } from '../types/shipment';
import { StorageService } from '../utils/storage';

export class AuthService {
  private static readonly DEMO_CREDENTIALS = {
    username: 'admin',
    password: 'shipsy123'
  };

  static login(username: string, password: string): Promise<User> {
    return new Promise((resolve, reject) => {
      // Simulate API call delay
      setTimeout(() => {
        if (username === this.DEMO_CREDENTIALS.username && password === this.DEMO_CREDENTIALS.password) {
          const user: User = {
            username,
            isAuthenticated: true
          };
          StorageService.saveUser(user);
          resolve(user);
        } else {
          reject(new Error('Invalid username or password'));
        }
      }, 500);
    });
  }

  static logout(): void {
    StorageService.clearUser();
  }

  static getCurrentUser(): User | null {
    return StorageService.getUser();
  }

  static isAuthenticated(): boolean {
    const user = this.getCurrentUser();
    return user?.isAuthenticated || false;
  }
}