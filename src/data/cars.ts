import { Car } from '../types';

export const cars: Car[] = [
  {
    id: '1',
    make: 'Toyota',
    model: 'Camry',
    year: 2023,
    type: 'Sedan',
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Gasoline',
    pricePerDay: 45,
    features: ['Air Conditioning', 'Backup Camera', 'Bluetooth', 'Cruise Control'],
    images: [
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
    ],
    available: true,
    description: 'Reliable and comfortable sedan perfect for business trips and daily commuting.'
  },
  {
    id: '2',
    make: 'Honda',
    model: 'CR-V',
    year: 2023,
    type: 'SUV',
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Gasoline',
    pricePerDay: 55,
    features: ['All-Wheel Drive', 'Air Conditioning', 'Backup Camera', 'Bluetooth', 'Sunroof'],
    images: [
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
    ],
    available: true,
    description: 'Spacious SUV ideal for family trips and outdoor adventures.'
  },
  {
    id: '3',
    make: 'BMW',
    model: '3 Series',
    year: 2023,
    type: 'Luxury Sedan',
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Gasoline',
    pricePerDay: 85,
    features: ['Leather Seats', 'Navigation System', 'Premium Sound', 'Heated Seats', 'Sunroof'],
    images: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
    ],
    available: true,
    description: 'Luxury sedan with premium features for those who appreciate the finer things.'
  },
  {
    id: '4',
    make: 'Ford',
    model: 'F-150',
    year: 2023,
    type: 'Pickup Truck',
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Gasoline',
    pricePerDay: 65,
    features: ['4WD', 'Towing Package', 'Backup Camera', 'Bluetooth', 'Bed Liner'],
    images: [
      'https://images.unsplash.com/photo-1606648847801-fcd61b5d46e4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
    ],
    available: true,
    description: 'Powerful pickup truck perfect for hauling and heavy-duty work.'
  },
  {
    id: '5',
    make: 'Tesla',
    model: 'Model 3',
    year: 2023,
    type: 'Electric Sedan',
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Electric',
    pricePerDay: 75,
    features: ['Autopilot', 'Premium Connectivity', 'Glass Roof', 'Supercharging', 'Over-the-Air Updates'],
    images: [
      'https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80'
    ],
    available: true,
    description: 'Cutting-edge electric sedan with advanced technology and zero emissions.'
  },
  {
    id: '6',
    make: 'Jeep',
    model: 'Wrangler',
    year: 2023,
    type: 'SUV',
    seats: 4,
    transmission: 'Manual',
    fuel: 'Gasoline',
    pricePerDay: 60,
    features: ['4WD', 'Removable Doors', 'Fold-Down Windshield', 'Off-Road Tires', 'Rock Rails'],
    images: [
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80'
    ],
    available: true,
    description: 'Ultimate off-road vehicle for adventure seekers and outdoor enthusiasts.'
  }
];