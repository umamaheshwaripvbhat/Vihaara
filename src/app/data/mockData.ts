export type PlaceCategory =
  | 'Mall'
  | 'Restaurant'
  | 'Park'
  | 'Temple'
  | 'Play Area'
  | 'Salon'
  | 'Shopping'
  | 'Famous Spot'
  | 'Outing Spot';

export interface Place {
  id: string;
  name: string;
  category: PlaceCategory;
  subcategory?: string;
  distance: number;       // km
  travelTime: number;     // minutes
  visitTime: number;      // typical visit minutes
  rating: number;         // 1–5
  reviewCount: number;
  image: string;
  address: string;
  description: string;
  isVeg?: boolean;
  isNonVeg?: boolean;
  isOpen: boolean;
  openHours: string;
  tags: string[];
  lat: number;
  lng: number;
  price?: string;
  isSaved?: boolean;
  isFeatured?: boolean;
}

export interface Category {
  id: PlaceCategory;
  label: string;
  emoji: string;
  color: string;
  bgColor: string;
}

export const CATEGORIES: Category[] = [
  { id: 'Mall',         label: 'Malls',          emoji: '🏬', color: '#6366F1', bgColor: '#EEF2FF' },
  { id: 'Restaurant',   label: 'Restaurants',    emoji: '🍽️', color: '#F97316', bgColor: '#FFF7ED' },
  { id: 'Park',         label: 'Parks',          emoji: '🌿', color: '#10B981', bgColor: '#ECFDF5' },
  { id: 'Temple',       label: 'Temples',        emoji: '🛕', color: '#F59E0B', bgColor: '#FFFBEB' },
  { id: 'Play Area',    label: 'Play Areas',     emoji: '🎠', color: '#EC4899', bgColor: '#FDF2F8' },
  { id: 'Salon',        label: 'Salons',         emoji: '✂️', color: '#8B5CF6', bgColor: '#F5F3FF' },
  { id: 'Shopping',     label: 'Shopping',       emoji: '🛍️', color: '#14B8A6', bgColor: '#F0FDFA' },
  { id: 'Famous Spot',  label: 'Famous Spots',   emoji: '⭐', color: '#EF4444', bgColor: '#FEF2F2' },
  { id: 'Outing Spot',  label: 'Outing Spots',   emoji: '🌅', color: '#0EA5E9', bgColor: '#F0F9FF' },
];

export const TIME_OPTIONS = [
  { label: '30 min',  value: 30 },
  { label: '1 hour',  value: 60 },
  { label: '2 hours', value: 120 },
  { label: '3 hours', value: 180 },
  { label: '4+ hours',value: 240 },
];

export const PLACES: Place[] = [
  {
    id: '1',
    name: 'Lalbagh Botanical Garden',
    category: 'Park',
    distance: 2.3,
    travelTime: 8,
    visitTime: 60,
    rating: 4.5,
    reviewCount: 12847,
    image: 'https://images.unsplash.com/photo-1657182755266-996060a83277?w=800&q=80',
    address: 'Mavalli, Bengaluru, Karnataka 560004',
    description: 'A 240-acre botanical garden with a glass house, serene lake, and diverse flora. One of Bangalore\'s most beloved green spaces for morning walks and family outings.',
    isOpen: true,
    openHours: '6:00 AM – 7:00 PM',
    tags: ['Nature', 'Walking', 'Photography', 'Family'],
    lat: 12.9507,
    lng: 77.5848,
    price: '₹20/person',
    isFeatured: true,
  },
  {
    id: '2',
    name: 'Phoenix Marketcity',
    category: 'Mall',
    distance: 3.1,
    travelTime: 12,
    visitTime: 120,
    rating: 4.3,
    reviewCount: 8924,
    image: 'https://images.unsplash.com/photo-1725121688291-ed19354b618b?w=800&q=80',
    address: 'Whitefield Main Rd, Bengaluru, Karnataka 560048',
    description: 'One of Bangalore\'s largest malls featuring over 250 brands, a food court, multiplex cinema, and entertainment zones.',
    isOpen: true,
    openHours: '11:00 AM – 10:00 PM',
    tags: ['Shopping', 'Food Court', 'Cinema', 'Entertainment'],
    lat: 12.9965,
    lng: 77.6975,
    price: 'Free entry',
    isFeatured: true,
  },
  {
    id: '3',
    name: 'MTR – Mavalli Tiffin Room',
    category: 'Restaurant',
    subcategory: 'South Indian',
    distance: 1.8,
    travelTime: 6,
    visitTime: 45,
    rating: 4.6,
    reviewCount: 21034,
    image: 'https://images.unsplash.com/photo-1763626080059-523898c7ffef?w=800&q=80',
    address: '14, Lalbagh Rd, Mavalli, Bengaluru 560004',
    description: 'Iconic Bangalore restaurant since 1924, famous for its authentic South Indian breakfast – must-try Rava Idli and Filter Coffee.',
    isOpen: true,
    openHours: '6:30 AM – 12:30 PM, 3:30 PM – 8:00 PM',
    tags: ['South Indian', 'Iconic', 'Breakfast', 'Filter Coffee'],
    lat: 12.9494,
    lng: 77.5816,
    price: '₹150–300 for two',
    isVeg: true,
    isFeatured: true,
  },
  {
    id: '4',
    name: 'ISKCON Temple Bangalore',
    category: 'Temple',
    distance: 4.5,
    travelTime: 18,
    visitTime: 45,
    rating: 4.7,
    reviewCount: 34521,
    image: 'https://images.unsplash.com/photo-1692173248120-59547c3d4653?w=800&q=80',
    address: 'Hare Krishna Hill, Chord Rd, Rajajinagar, Bengaluru 560010',
    description: 'A magnificent temple dedicated to Radha Krishna, built in 1997. Features beautiful architecture, prasad restaurant, and a multimedia museum.',
    isOpen: true,
    openHours: '7:15 AM – 8:30 PM',
    tags: ['Spiritual', 'Architecture', 'Prasad', 'Peace'],
    lat: 13.0107,
    lng: 77.5550,
    price: 'Free',
    isFeatured: true,
  },
  {
    id: '5',
    name: 'Wonderla Amusement Park',
    category: 'Outing Spot',
    distance: 28.0,
    travelTime: 55,
    visitTime: 240,
    rating: 4.4,
    reviewCount: 18293,
    image: 'https://images.unsplash.com/photo-1638450097227-c205da18662b?w=800&q=80',
    address: 'Mysuru Rd, Bangalore 562109',
    description: 'South India\'s largest amusement park with 60+ thrilling rides, water rides, rain disco, and resort facilities.',
    isOpen: true,
    openHours: '10:00 AM – 6:00 PM',
    tags: ['Rides', 'Water Park', 'Family', 'Adventure'],
    lat: 12.8469,
    lng: 77.3894,
    price: '₹1,000–1,300/person',
  },
  {
    id: '6',
    name: 'Commercial Street',
    category: 'Shopping',
    distance: 1.5,
    travelTime: 5,
    visitTime: 90,
    rating: 4.2,
    reviewCount: 15672,
    image: 'https://images.unsplash.com/photo-1640181637089-cce4a3040ed2?w=800&q=80',
    address: 'Commercial Street, Shivajinagar, Bengaluru 560001',
    description: 'Bangalore\'s most popular shopping street with 400+ shops selling clothing, accessories, electronics, and street food.',
    isOpen: true,
    openHours: '10:00 AM – 9:00 PM',
    tags: ['Street Shopping', 'Bargains', 'Clothes', 'Street Food'],
    lat: 12.9791,
    lng: 77.6086,
    price: 'Starting ₹100',
    isFeatured: true,
  },
  {
    id: '7',
    name: 'Cubbon Park',
    category: 'Park',
    distance: 1.2,
    travelTime: 4,
    visitTime: 45,
    rating: 4.4,
    reviewCount: 9823,
    image: 'https://images.unsplash.com/photo-1657182755266-996060a83277?w=800&q=80',
    address: 'Kasturba Rd, Ambedkar Veedhi, Bengaluru 560001',
    description: 'A sprawling 300-acre park in the heart of the city with jogging tracks, children\'s area, and heritage buildings.',
    isOpen: true,
    openHours: '6:00 AM – 6:00 PM',
    tags: ['Jogging', 'Cycling', 'Picnic', 'Heritage'],
    lat: 12.9763,
    lng: 77.5929,
    price: 'Free',
  },
  {
    id: '8',
    name: 'Fun World Kids Zone',
    category: 'Play Area',
    distance: 2.8,
    travelTime: 10,
    visitTime: 90,
    rating: 4.1,
    reviewCount: 3421,
    image: 'https://images.unsplash.com/photo-1569466126773-842a038eae3e?w=800&q=80',
    address: 'Bellary Rd, Bengaluru 560032',
    description: 'A dedicated kids\' play zone with trampolines, ball pits, climbing walls, and supervised play areas for children aged 2–14.',
    isOpen: true,
    openHours: '10:00 AM – 8:00 PM',
    tags: ['Kids', 'Indoor Play', 'Trampolines', 'Family'],
    lat: 13.0298,
    lng: 77.5946,
    price: '₹300–500/child',
  },
  {
    id: '9',
    name: 'Lakmé Salon Indiranagar',
    category: 'Salon',
    distance: 3.4,
    travelTime: 14,
    visitTime: 60,
    rating: 4.3,
    reviewCount: 1892,
    image: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=800&q=80',
    address: '100 Feet Rd, Indiranagar, Bengaluru 560038',
    description: 'Premium beauty salon offering haircuts, coloring, skin care, and bridal makeovers by certified professionals.',
    isOpen: true,
    openHours: '9:00 AM – 8:00 PM',
    tags: ['Haircut', 'Skin Care', 'Beauty', 'Premium'],
    lat: 12.9784,
    lng: 77.6408,
    price: '₹500–3000',
  },
  {
    id: '10',
    name: 'UB City Mall',
    category: 'Mall',
    distance: 1.9,
    travelTime: 7,
    visitTime: 120,
    rating: 4.5,
    reviewCount: 11234,
    image: 'https://images.unsplash.com/photo-1725121688291-ed19354b618b?w=800&q=80',
    address: 'UB City, Vittal Mallya Rd, Bengaluru 560001',
    description: 'Bangalore\'s iconic luxury mall with premium brands, fine-dining restaurants, and a vibrant social scene.',
    isOpen: true,
    openHours: '10:00 AM – 10:00 PM',
    tags: ['Luxury', 'Premium Brands', 'Fine Dining', 'Social'],
    lat: 12.9716,
    lng: 77.5946,
    price: 'Free entry',
    isFeatured: true,
  },
  {
    id: '11',
    name: 'Vidhan Soudha',
    category: 'Famous Spot',
    distance: 2.0,
    travelTime: 7,
    visitTime: 30,
    rating: 4.6,
    reviewCount: 28934,
    image: 'https://images.unsplash.com/photo-1679999261202-79070e04f5a7?w=800&q=80',
    address: 'Dr Ambedkar Veedhi, Bengaluru 560001',
    description: 'The majestic granite building housing the Karnataka Legislature, illuminated beautifully at night. An iconic Bangalore landmark.',
    isOpen: true,
    openHours: 'Open 24 hrs (exterior)',
    tags: ['Landmark', 'Architecture', 'Photography', 'History'],
    lat: 12.9793,
    lng: 77.5908,
    price: 'Free',
    isFeatured: true,
  },
  {
    id: '12',
    name: 'Dodda Ganesha Temple',
    category: 'Temple',
    distance: 2.1,
    travelTime: 8,
    visitTime: 30,
    rating: 4.5,
    reviewCount: 7823,
    image: 'https://images.unsplash.com/photo-1692173248120-59547c3d4653?w=800&q=80',
    address: 'Bull Temple Rd, Basavanagudi, Bengaluru 560004',
    description: 'Home to one of the largest Ganesha idols in the world, carved from a single granite rock. A 16th-century temple with serene surroundings.',
    isOpen: true,
    openHours: '6:00 AM – 12:30 PM, 5:00 PM – 9:00 PM',
    tags: ['Spiritual', 'Heritage', 'Architecture', 'Historic'],
    lat: 12.9427,
    lng: 77.5698,
    price: 'Free',
  },
];

export const REVIEWS = [
  { id: 'r1', placeId: '1', user: 'Priya S.', avatar: 'P', rating: 5, comment: 'Beautiful garden, perfect for morning walks. The glass house is a must-see!', date: '2 days ago' },
  { id: 'r2', placeId: '1', user: 'Rahul M.', avatar: 'R', rating: 4, comment: 'Very peaceful and green. A bit crowded on weekends but still worth a visit.', date: '1 week ago' },
  { id: 'r3', placeId: '2', user: 'Sneha K.', avatar: 'S', rating: 5, comment: 'Great mall! Lots of brand variety and the food court is amazing.', date: '3 days ago' },
  { id: 'r4', placeId: '3', user: 'Arjun T.', avatar: 'A', rating: 5, comment: 'Best masala dosa in Bangalore, no contest. Queue is worth it!', date: '5 days ago' },
];

export const USER_PROFILE = {
  name: 'Ananya Sharma',
  email: 'ananya.sharma@gmail.com',
  phone: '+91 98765 43210',
  avatar: 'https://images.unsplash.com/photo-1675526607070-f5cbd71dde92?w=400&q=80',
  location: 'Koramangala, Bangalore',
  placesVisited: 24,
  reviewsGiven: 12,
  savedPlaces: 8,
  memberSince: 'January 2024',
};
