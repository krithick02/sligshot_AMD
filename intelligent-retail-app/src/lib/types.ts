export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stockCount: number;
  tags: string[];
  attributes: Record<string, string>; // e.g. Color, Size
}

export interface User {
  id: string;
  email: string;
  role: 'CUSTOMER' | 'ADMIN';
}

export type EventType = 'VIEW_PRODUCT' | 'ADD_TO_CART' | 'PURCHASE' | 'SEARCH' | 'STOCK_ANOMALY';

export interface TrackerEvent {
  id: string;
  userId: string; // or sessionId
  eventType: EventType;
  metadata: any; // e.g. productId, search query, anomaly details
  timestamp: string;
}

export interface Order {
  id: string;
  userId: string;
  items: { productId: string; quantity: number }[];
  total: number;
  status: 'PENDING' | 'COMPLETED' | 'SHIPPED';
  timestamp: string;
}
