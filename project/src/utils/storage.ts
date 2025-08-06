import { Shipment, User } from '../types/shipment';

const STORAGE_KEYS = {
  SHIPMENTS: 'shipsy_shipments',
  USER: 'shipsy_user',
  NEXT_ID: 'shipsy_next_id'
};

export class StorageService {
  static getShipments(): Shipment[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SHIPMENTS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading shipments:', error);
      return [];
    }
  }

  static saveShipments(shipments: Shipment[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.SHIPMENTS, JSON.stringify(shipments));
    } catch (error) {
      console.error('Error saving shipments:', error);
      throw new Error('Failed to save shipments');
    }
  }

  static getUser(): User | null {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USER);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error loading user:', error);
      return null;
    }
  }

  static saveUser(user: User): void {
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch (error) {
      console.error('Error saving user:', error);
      throw new Error('Failed to save user session');
    }
  }

  static clearUser(): void {
    localStorage.removeItem(STORAGE_KEYS.USER);
  }

  static getNextId(): number {
    try {
      const id = localStorage.getItem(STORAGE_KEYS.NEXT_ID);
      return id ? parseInt(id, 10) : 1;
    } catch (error) {
      console.error('Error getting next ID:', error);
      return 1;
    }
  }

  static incrementId(): number {
    const nextId = this.getNextId();
    localStorage.setItem(STORAGE_KEYS.NEXT_ID, (nextId + 1).toString());
    return nextId;
  }
}