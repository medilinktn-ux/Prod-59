export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  type: 'sedan' | 'suv' | 'hatchback' | 'coupe' | 'convertible' | 'minivan' | 'pickup';
  fuelType: 'gasoline' | 'diesel' | 'electric' | 'hybrid';
  transmission: 'manual' | 'automatic';
  seats: number;
  doors: number;
  color: string;
  mileage: number;
  dailyRate: number;
  currency: string;
  location: {
    city: string;
    state: string;
    country: string;
    address?: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  features: string[];
  images: string[];
  rating: number;
  reviewCount: number;
  available: boolean;
  availabilityDates?: {
    start: string;
    end: string;
  }[];
  owner?: {
    id: string;
    name: string;
    rating: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface CarFilters {
  make?: string;
  model?: string;
  type?: Car['type'];
  fuelType?: Car['fuelType'];
  transmission?: Car['transmission'];
  minSeats?: number;
  maxPrice?: number;
  location?: string;
  startDate?: string;
  endDate?: string;
  features?: string[];
}

export interface CarBooking {
  id: string;
  carId: string;
  userId: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  dailyRate: number;
  totalAmount: number;
  currency: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  pickupLocation: string;
  dropoffLocation?: string;
  createdAt: string;
  updatedAt: string;
}