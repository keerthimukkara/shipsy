import React, { useState, useEffect } from 'react';
import { X, Save, Package } from 'lucide-react';
import { Shipment, ShipmentStatus, ShipmentPriority } from '../types/shipment';
import { ShipmentService } from '../services/shipmentService';

interface ShipmentFormProps {
  shipment?: Shipment;
  onSave: () => void;
  onCancel: () => void;
}

export const ShipmentForm: React.FC<ShipmentFormProps> = ({ shipment, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    origin: '',
    destination: '',
    status: ShipmentStatus.PENDING,
    priority: ShipmentPriority.MEDIUM,
    isFragile: false,
    weight: '',
    estimatedDelivery: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (shipment) {
      setFormData({
        origin: shipment.origin,
        destination: shipment.destination,
        status: shipment.status,
        priority: shipment.priority,
        isFragile: shipment.isFragile,
        weight: shipment.weight.toString(),
        estimatedDelivery: shipment.estimatedDelivery
      });
    }
  }, [shipment]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const weight = parseFloat(formData.weight);
      if (isNaN(weight) || weight <= 0) {
        throw new Error('Weight must be a positive number');
      }

      const shipmentData = {
        ...formData,
        weight
      };

      if (shipment) {
        ShipmentService.updateShipment(shipment.id, shipmentData);
      } else {
        ShipmentService.createShipment(shipmentData);
      }

      onSave();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save shipment');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Package className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">
              {shipment ? 'Edit Shipment' : 'Create New Shipment'}
            </h2>
          </div>
          <button
            onClick={onCancel}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="origin" className="block text-sm font-medium text-gray-700 mb-2">
                Origin *
              </label>
              <input
                id="origin"
                name="origin"
                type="text"
                value={formData.origin}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., Mumbai, India"
                required
              />
            </div>

            <div>
              <label htmlFor="destination" className="block text-sm font-medium text-gray-700 mb-2">
                Destination *
              </label>
              <input
                id="destination"
                name="destination"
                type="text"
                value={formData.destination}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., Dubai, UAE"
                required
              />
            </div>

            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">
                Status *
              </label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value={ShipmentStatus.PENDING}>Pending</option>
                <option value={ShipmentStatus.IN_TRANSIT}>In Transit</option>
                <option value={ShipmentStatus.OUT_FOR_DELIVERY}>Out for Delivery</option>
                <option value={ShipmentStatus.DELIVERED}>Delivered</option>
                <option value={ShipmentStatus.CANCELLED}>Cancelled</option>
              </select>
            </div>

            <div>
              <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-2">
                Priority *
              </label>
              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value={ShipmentPriority.LOW}>Low</option>
                <option value={ShipmentPriority.MEDIUM}>Medium</option>
                <option value={ShipmentPriority.HIGH}>High</option>
                <option value={ShipmentPriority.URGENT}>Urgent</option>
              </select>
            </div>

            <div>
              <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-2">
                Weight (kg) *
              </label>
              <input
                id="weight"
                name="weight"
                type="number"
                step="0.1"
                min="0.1"
                value={formData.weight}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., 25.5"
                required
              />
            </div>

            <div>
              <label htmlFor="estimatedDelivery" className="block text-sm font-medium text-gray-700 mb-2">
                Estimated Delivery *
              </label>
              <input
                id="estimatedDelivery"
                name="estimatedDelivery"
                type="date"
                value={formData.estimatedDelivery}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          <div className="flex items-center">
            <input
              id="isFragile"
              name="isFragile"
              type="checkbox"
              checked={formData.isFragile}
              onChange={handleChange}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="isFragile" className="ml-2 block text-sm text-gray-700">
              Fragile item (requires special handling)
            </label>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              {shipment ? 'Update' : 'Create'} Shipment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};