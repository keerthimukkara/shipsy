import { Shipment, ShipmentStatus, ShipmentPriority, ShipmentFilters } from '../types/shipment';
import { StorageService } from '../utils/storage';

export class ShipmentService {
  static getAllShipments(): Shipment[] {
    return StorageService.getShipments();
  }

  static getShipmentById(id: string): Shipment | null {
    const shipments = this.getAllShipments();
    return shipments.find(shipment => shipment.id === id) || null;
  }

  static createShipment(shipmentData: Omit<Shipment, 'id' | 'createdAt' | 'updatedAt' | 'trackingNumber'>): Shipment {
    const shipments = this.getAllShipments();
    const id = StorageService.incrementId().toString();
    const trackingNumber = this.generateTrackingNumber();
    const now = new Date().toISOString();

    const newShipment: Shipment = {
      ...shipmentData,
      id,
      trackingNumber,
      createdAt: now,
      updatedAt: now
    };

    shipments.push(newShipment);
    StorageService.saveShipments(shipments);
    return newShipment;
  }

  static updateShipment(id: string, updates: Partial<Omit<Shipment, 'id' | 'createdAt' | 'trackingNumber'>>): Shipment | null {
    const shipments = this.getAllShipments();
    const index = shipments.findIndex(shipment => shipment.id === id);
    
    if (index === -1) {
      return null;
    }

    const updatedShipment = {
      ...shipments[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    shipments[index] = updatedShipment;
    StorageService.saveShipments(shipments);
    return updatedShipment;
  }

  static deleteShipment(id: string): boolean {
    const shipments = this.getAllShipments();
    const filteredShipments = shipments.filter(shipment => shipment.id !== id);
    
    if (filteredShipments.length === shipments.length) {
      return false; // Shipment not found
    }

    StorageService.saveShipments(filteredShipments);
    return true;
  }

  static filterShipments(filters: ShipmentFilters): Shipment[] {
    let shipments = this.getAllShipments();

    if (filters.status) {
      shipments = shipments.filter(shipment => shipment.status === filters.status);
    }

    if (filters.priority) {
      shipments = shipments.filter(shipment => shipment.priority === filters.priority);
    }

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      shipments = shipments.filter(shipment =>
        shipment.trackingNumber.toLowerCase().includes(searchTerm) ||
        shipment.origin.toLowerCase().includes(searchTerm) ||
        shipment.destination.toLowerCase().includes(searchTerm)
      );
    }

    return shipments;
  }

  static paginateShipments(shipments: Shipment[], page: number, itemsPerPage: number) {
    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    
    return {
      items: shipments.slice(startIndex, endIndex),
      totalPages: Math.ceil(shipments.length / itemsPerPage),
      totalItems: shipments.length,
      currentPage: page,
      itemsPerPage
    };
  }

  private static generateTrackingNumber(): string {
    const prefix = 'SHP';
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `${prefix}${timestamp}${random}`;
  }

  static initializeSampleData(): void {
    const existingShipments = this.getAllShipments();
    if (existingShipments.length === 0) {
      const sampleShipments = [
        {
          origin: 'Mumbai, India',
          destination: 'Dubai, UAE',
          status: ShipmentStatus.IN_TRANSIT,
          priority: ShipmentPriority.HIGH,
          isFragile: true,
          weight: 25.5,
          estimatedDelivery: '2025-01-25'
        },
        {
          origin: 'London, UK',
          destination: 'Sydney, Australia',
          status: ShipmentStatus.PENDING,
          priority: ShipmentPriority.MEDIUM,
          isFragile: false,
          weight: 15.2,
          estimatedDelivery: '2025-01-28'
        },
        {
          origin: 'Riyadh, Saudi Arabia',
          destination: 'Amsterdam, Netherlands',
          status: ShipmentStatus.DELIVERED,
          priority: ShipmentPriority.LOW,
          isFragile: false,
          weight: 8.7,
          estimatedDelivery: '2025-01-20'
        }
      ];

      sampleShipments.forEach(shipment => this.createShipment(shipment));
    }
  }
}