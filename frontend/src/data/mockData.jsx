// Mock flights data
export const mockFlights = [
  {
    id: 'ST101',
    flightNumber: 'ST-101',
    airline: 'SkyTravel',
    departure: {
      code: 'TUN',
      city: 'Tunis',
      airport: 'Tunis-Carthage International',
      time: '08:00',
      date: '2024-03-15',
      terminal: 'T1',
      gate: 'A12'
    },
    arrival: {
      code: 'CDG',
      city: 'Paris',
      airport: 'Charles de Gaulle',
      time: '11:30',
      date: '2024-03-15',
      terminal: '2E',
      gate: 'B45'
    },
    duration: '3h 30m',
    price: 450,
    seatsAvailable: 45,
    totalSeats: 180,
    aircraft: 'Airbus A320',
    classes: [
      { name: 'Economy', price: 450, seats: 150, baggage: '1x 23kg' },
      { name: 'Business', price: 850, seats: 24, baggage: '2x 32kg' },
      { name: 'First', price: 1200, seats: 6, baggage: '3x 32kg' }
    ],
    status: 'Scheduled'
  },
  {
    id: 'ST102',
    flightNumber: 'ST-102',
    airline: 'SkyTravel',
    departure: {
      code: 'TUN',
      city: 'Tunis',
      airport: 'Tunis-Carthage International',
      time: '14:00',
      date: '2024-03-16',
      terminal: 'T1',
      gate: 'B23'
    },
    arrival: {
      code: 'MAD',
      city: 'Madrid',
      airport: 'Adolfo Suárez Madrid-Barajas',
      time: '16:30',
      date: '2024-03-16',
      terminal: 'T4',
      gate: 'C12'
    },
    duration: '2h 30m',
    price: 320,
    seatsAvailable: 28,
    totalSeats: 180,
    aircraft: 'Boeing 737',
    classes: [
      { name: 'Economy', price: 320, seats: 156, baggage: '1x 23kg' },
      { name: 'Business', price: 650, seats: 24, baggage: '2x 32kg' }
    ],
    status: 'Scheduled'
  },
  {
    id: 'ST103',
    flightNumber: 'ST-103',
    airline: 'SkyTravel',
    departure: {
      code: 'TUN',
      city: 'Tunis',
      airport: 'Tunis-Carthage International',
      time: '20:00',
      date: '2024-03-17',
      terminal: 'T1',
      gate: 'A34'
    },
    arrival: {
      code: 'IST',
      city: 'Istanbul',
      airport: 'Istanbul Airport',
      time: '23:30',
      date: '2024-03-17',
      terminal: 'D',
      gate: 'D56'
    },
    duration: '2h 30m',
    price: 280,
    seatsAvailable: 12,
    totalSeats: 180,
    aircraft: 'Airbus A320',
    classes: [
      { name: 'Economy', price: 280, seats: 174, baggage: '1x 23kg' },
      { name: 'Business', price: 550, seats: 6, baggage: '2x 32kg' }
    ],
    status: 'Scheduled'
  }
];

// Mock users data
export const mockUsers = [
  {
    id: 'U001',
    name: 'Admin User',
    email: 'admin@skytravel.com',
    role: 'admin',
    phone: '+216 12 345 678'
  },
  {
    id: 'U002',
    name: 'Agent Smith',
    email: 'agent@skytravel.com',
    role: 'agent',
    phone: '+216 23 456 789'
  }
];

// Mock bookings data
export const mockBookings = [
  {
    id: 'B001',
    userId: 'U003',
    flightId: 'ST101',
    passengers: 2,
    totalPrice: 900,
    status: 'confirmed',
    bookingDate: '2024-03-10',
    seatNumbers: ['15A', '15B'],
    class: 'Economy',
    paymentStatus: 'paid'
  }
];

// Seat map for selection
export const seatMap = [
  ['1A', '1B', '1C', ' ', '1D', '1E', '1F'],
  ['2A', '2B', '2C', ' ', '2D', '2E', '2F'],
  ['3A', '3B', '3C', ' ', '3D', '3E', '3F'],
  ['4A', '4B', '4C', ' ', '4D', '4E', '4F'],
  ['5A', '5B', '5C', ' ', '5D', '5E', '5F'],
  ['6A', '6B', '6C', ' ', '6D', '6E', '6F'],
  ['7A', '7B', '7C', ' ', '7D', '7E', '7F'],
  ['8A', '8B', '8C', ' ', '8D', '8E', '8F'],
  ['9A', '9B', '9C', ' ', '9D', '9E', '9F'],
  ['10A', '10B', '10C', ' ', '10D', '10E', '10F']
];

// Statistics data
export const statistics = {
  monthlyRevenue: [45000, 52000, 48000, 61000, 58000, 73000],
  flightOccupancy: [78, 82, 75, 90, 85, 88],
  popularRoutes: [
    { route: 'TUN → CDG', bookings: 245 },
    { route: 'TUN → MAD', bookings: 189 },
    { route: 'TUN → IST', bookings: 156 }
  ]
};