import { Product, User, TrackerEvent, Order } from '../types';
import { v4 as uuidv4 } from 'uuid';

class MockNoSQLDatabase {
  public products: Product[] = [
    {
      id: 'p_1',
      name: 'Neural Interface Headset',
      description: 'Advanced BCI for seamless integration with smart environments.',
      price: 899.99,
      image: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&q=80&w=800',
      category: 'Electronics',
      stockCount: 15,
      tags: ['premium', 'tech', 'bci'],
      attributes: { Color: 'Obsidian', Size: 'Adjustable' }
    },
    {
      id: 'p_2',
      name: 'Quantum Core Smartwatch',
      description: 'Holographic projection and atomic precision timekeeping.',
      price: 499.00,
      image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=800',
      category: 'Wearables',
      stockCount: 120,
      tags: ['hologram', 'wearable', 'tech'],
      attributes: { Color: 'Silver', Size: 'Medium' }
    },
    {
      id: 'p_3',
      name: 'AeroGlide Hover Sneakers',
      description: 'Anti-gravity propulsion for everyday commuting.',
      price: 250.00,
      image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800',
      category: 'Footwear',
      stockCount: 5,
      tags: ['shoes', 'hover', 'lifestyle'],
      attributes: { Color: 'Neon Green', Size: '10' }
    },
    {
      id: 'p_4',
      name: 'Cybernetic Exo-Jacket',
      description: 'Smart climate control and kinetic charging built-in.',
      price: 650.00,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800',
      category: 'Apparel',
      stockCount: 50,
      tags: ['jacket', 'smart', 'clothing'],
      attributes: { Color: 'Matte Black', Size: 'L' }
    },
    {
      id: 'p_5',
      name: 'Plasma Arc Earbuds',
      description: 'True wireless earbuds with haptic touch and neural audio EQ.',
      price: 179.99,
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=800',
      category: 'Electronics',
      stockCount: 200,
      tags: ['audio', 'wireless', 'premium'],
      attributes: { Color: 'Midnight', Size: 'Universal' }
    },
    {
      id: 'p_6',
      name: 'HoloLens Sunglasses',
      description: 'AR-integrated sunglasses with real-time HUD overlay.',
      price: 349.00,
      image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&q=80&w=800',
      category: 'Wearables',
      stockCount: 40,
      tags: ['ar', 'glasses', 'tech'],
      attributes: { Color: 'Chrome', Size: 'Adjustable' }
    },
    {
      id: 'p_7',
      name: 'Bio-Weave Running Shorts',
      description: 'Self-cooling fabric with biometric compression zones.',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800',
      category: 'Apparel',
      stockCount: 300,
      tags: ['sports', 'bio', 'clothing'],
      attributes: { Color: 'Electric Blue', Size: 'M' }
    },
    {
      id: 'p_8',
      name: 'Gravity-Defying Backpack',
      description: 'Zero-gravity suspension system with 72hr battery.',
      price: 320.00,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800',
      category: 'Accessories',
      stockCount: 75,
      tags: ['bag', 'tech', 'lifestyle'],
      attributes: { Color: 'Stealth Gray', Size: '30L' }
    },
    {
      id: 'p_9',
      name: 'NanoBot Skincare Kit',
      description: 'AI-driven nanobots that repair and hydrate skin at the cellular level.',
      price: 199.00,
      image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&q=80&w=800',
      category: 'Beauty',
      stockCount: 90,
      tags: ['beauty', 'nanotech', 'skincare'],
      attributes: { Type: 'Regenerative', Formula: 'Neural-Peptide' }
    },
    {
      id: 'p_10',
      name: 'UltraSlim Foldable Tablet',
      description: 'Paper-thin 13-inch display with adaptive touch surface.',
      price: 1299.00,
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=800',
      category: 'Electronics',
      stockCount: 30,
      tags: ['tablet', 'foldable', 'premium'],
      attributes: { Color: 'Lunar White', Storage: '512GB' }
    },
    {
      id: 'p_11',
      name: 'Ion-Charged Water Bottle',
      description: 'Self-purifying titanium bottle with ion tech and hydration AI.',
      price: 69.99,
      image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=800',
      category: 'Accessories',
      stockCount: 500,
      tags: ['hydration', 'eco', 'wellness'],
      attributes: { Material: 'Titanium', Capacity: '750ml' }
    },
    {
      id: 'p_12',
      name: 'Exo-Grip Fingerless Gloves',
      description: 'Carbon-fiber exoskeletal gloves for precision grip and haptic feedback.',
      price: 139.00,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=800',
      category: 'Accessories',
      stockCount: 60,
      tags: ['gloves', 'haptic', 'wearable'],
      attributes: { Color: 'Carbon Black', Size: 'L' }
    },
    {
      id: 'p_13',
      name: 'SolarSync Smart Cap',
      description: 'Converts solar energy to charge your wearables while keeping you cool.',
      price: 119.99,
      image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=800',
      category: 'Apparel',
      stockCount: 180,
      tags: ['headwear', 'solar', 'eco'],
      attributes: { Color: 'Olive', Size: 'Universal' }
    },
    {
      id: 'p_14',
      name: 'DeepSleep Neural Band',
      description: 'AI-guided sleep optimization via EEG monitoring and binaural soundscapes.',
      price: 289.00,
      image: 'https://images.unsplash.com/photo-1518644730709-0835105d9daa?auto=format&fit=crop&q=80&w=800',
      category: 'Wearables',
      stockCount: 45,
      tags: ['sleep', 'wellness', 'neuro'],
      attributes: { Color: 'Midnight Blue', Size: 'Adjustable' }
    },
    {
      id: 'p_15',
      name: 'ThermaCraft Smart Mug',
      description: 'App-controlled temperature maintenance with a 6-hour thermal reserve.',
      price: 59.99,
      image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&q=80&w=800',
      category: 'Accessories',
      stockCount: 800,
      tags: ['kitchen', 'smart', 'beverage'],
      attributes: { Color: 'Slate Gray', Capacity: '400ml' }
    },
    {
      id: 'p_16',
      name: 'ProTrack Athlete Insoles',
      description: 'Pressure-sensing insoles with real-time gait analysis and coaching.',
      price: 149.00,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800',
      category: 'Footwear',
      stockCount: 220,
      tags: ['sports', 'health', 'feet'],
      attributes: { Size: 'EU 38-46', Compatibility: 'iOS & Android' }
    },
    {
      id: 'p_17',
      name: 'Aether Desk Speaker',
      description: 'Levitating Bluetooth speaker with 360° spatial audio and LED ambience.',
      price: 399.00,
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=800',
      category: 'Electronics',
      stockCount: 25,
      tags: ['audio', 'levitating', 'lounge'],
      attributes: { Color: 'Titanium White', Connectivity: 'Bluetooth 5.3' }
    }

  ];

  public users: User[] = [
    { id: 'u_1', email: 'admin@intelretail.com', role: 'ADMIN' },
    { id: 'u_2', email: 'customer@test.com', role: 'CUSTOMER' }
  ];

  // Pre-seeded events — rich mix of views, purchases, cart-adds, searches & anomalies
  public events: TrackerEvent[] = [
    // Views
    { id: 'e_1',  userId: 'u_2',    eventType: 'VIEW_PRODUCT',  metadata: { productId: 'p_1' },  timestamp: new Date(Date.now() - 1000 * 60 * 90).toISOString() },
    { id: 'e_2',  userId: 'u_3',    eventType: 'VIEW_PRODUCT',  metadata: { productId: 'p_5' },  timestamp: new Date(Date.now() - 1000 * 60 * 85).toISOString() },
    { id: 'e_3',  userId: 'u_4',    eventType: 'VIEW_PRODUCT',  metadata: { productId: 'p_17' }, timestamp: new Date(Date.now() - 1000 * 60 * 80).toISOString() },
    { id: 'e_4',  userId: 'u_5',    eventType: 'VIEW_PRODUCT',  metadata: { productId: 'p_2' },  timestamp: new Date(Date.now() - 1000 * 60 * 75).toISOString() },
    { id: 'e_5',  userId: 'u_6',    eventType: 'VIEW_PRODUCT',  metadata: { productId: 'p_10' }, timestamp: new Date(Date.now() - 1000 * 60 * 70).toISOString() },
    { id: 'e_6',  userId: 'u_7',    eventType: 'VIEW_PRODUCT',  metadata: { productId: 'p_5' },  timestamp: new Date(Date.now() - 1000 * 60 * 65).toISOString() },
    // Cart adds
    { id: 'e_7',  userId: 'u_2',    eventType: 'ADD_TO_CART',   metadata: { productId: 'p_5' },  timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString() },
    { id: 'e_8',  userId: 'u_3',    eventType: 'ADD_TO_CART',   metadata: { productId: 'p_17' }, timestamp: new Date(Date.now() - 1000 * 60 * 58).toISOString() },
    { id: 'e_9',  userId: 'u_5',    eventType: 'ADD_TO_CART',   metadata: { productId: 'p_1' },  timestamp: new Date(Date.now() - 1000 * 60 * 55).toISOString() },
    { id: 'e_10', userId: 'u_8',    eventType: 'ADD_TO_CART',   metadata: { productId: 'p_10' }, timestamp: new Date(Date.now() - 1000 * 60 * 50).toISOString() },
    // Purchases
    { id: 'e_11', userId: 'u_2',    eventType: 'PURCHASE',      metadata: { productId: 'p_5',  price: 179.99 }, timestamp: new Date(Date.now() - 1000 * 60 * 48).toISOString() },
    { id: 'e_12', userId: 'u_3',    eventType: 'PURCHASE',      metadata: { productId: 'p_17', price: 399.00 }, timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString() },
    { id: 'e_13', userId: 'u_4',    eventType: 'PURCHASE',      metadata: { productId: 'p_5',  price: 179.99 }, timestamp: new Date(Date.now() - 1000 * 60 * 40).toISOString() },
    { id: 'e_14', userId: 'u_5',    eventType: 'PURCHASE',      metadata: { productId: 'p_1',  price: 899.99 }, timestamp: new Date(Date.now() - 1000 * 60 * 35).toISOString() },
    { id: 'e_15', userId: 'u_6',    eventType: 'PURCHASE',      metadata: { productId: 'p_5',  price: 179.99 }, timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString() },
    { id: 'e_16', userId: 'u_7',    eventType: 'PURCHASE',      metadata: { productId: 'p_2',  price: 499.00 }, timestamp: new Date(Date.now() - 1000 * 60 * 25).toISOString() },
    { id: 'e_17', userId: 'u_8',    eventType: 'PURCHASE',      metadata: { productId: 'p_10', price: 1299.00 }, timestamp: new Date(Date.now() - 1000 * 60 * 20).toISOString() },
    { id: 'e_18', userId: 'u_9',    eventType: 'PURCHASE',      metadata: { productId: 'p_17', price: 399.00 }, timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString() },
    { id: 'e_19', userId: 'u_10',   eventType: 'PURCHASE',      metadata: { productId: 'p_5',  price: 179.99 }, timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString() },
    { id: 'e_20', userId: 'u_11',   eventType: 'PURCHASE',      metadata: { productId: 'p_2',  price: 499.00 }, timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString() },
    // Searches
    { id: 'e_21', userId: 'u_5',    eventType: 'SEARCH',        metadata: { query: 'hover shoes' },   timestamp: new Date(Date.now() - 1000 * 60 * 55).toISOString() },
    { id: 'e_22', userId: 'u_9',    eventType: 'SEARCH',        metadata: { query: 'earbuds' },       timestamp: new Date(Date.now() - 1000 * 60 * 33).toISOString() },
    // ⚠️ Anomalies — multiple critical stock alerts
    { id: 'e_a1', userId: 'SYSTEM', eventType: 'STOCK_ANOMALY', metadata: { productId: 'p_3',  message: '🚨 AeroGlide Hover Sneakers: Stock critically low (Current: 5 units). Reorder immediately!' },         timestamp: new Date(Date.now() - 1000 * 60 * 42).toISOString() },
    { id: 'e_a2', userId: 'SYSTEM', eventType: 'STOCK_ANOMALY', metadata: { productId: 'p_17', message: '⚠️ Aether Desk Speaker: Selling 420% faster than average — stock projected to run out in 2 hrs.' },    timestamp: new Date(Date.now() - 1000 * 60 * 28).toISOString() },
    { id: 'e_a3', userId: 'SYSTEM', eventType: 'STOCK_ANOMALY', metadata: { productId: 'p_10', message: '🚨 UltraSlim Foldable Tablet: Only 30 units left. Flash sale demand spike detected (+300% views).' },    timestamp: new Date(Date.now() - 1000 * 60 * 18).toISOString() },
    { id: 'e_a4', userId: 'SYSTEM', eventType: 'STOCK_ANOMALY', metadata: { productId: 'p_1',  message: '⚠️ Neural Interface Headset: Down to 15 units. Potential stock-out within 6 hours at current velocity.' }, timestamp: new Date(Date.now() - 1000 * 60 * 8).toISOString() },
    { id: 'e_a5', userId: 'SYSTEM', eventType: 'STOCK_ANOMALY', metadata: { productId: 'p_6',  message: '⚠️ HoloLens Sunglasses: Unusual demand surge — 40 units remain. Recommend restocking within 24 hrs.' },  timestamp: new Date(Date.now() - 1000 * 60 * 3).toISOString() },
  ];

  // Pre-seeded orders — richer order history for revenue & best-seller computation
  public orders: Order[] = [
    { id: 'o_1',  userId: 'u_2',  items: [{ productId: 'p_5',  quantity: 1 }],                                   total: 179.99,  status: 'COMPLETED', timestamp: new Date(Date.now() - 1000 * 60 * 48).toISOString() },
    { id: 'o_2',  userId: 'u_3',  items: [{ productId: 'p_17', quantity: 1 }],                                   total: 399.00,  status: 'SHIPPED',   timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString() },
    { id: 'o_3',  userId: 'u_4',  items: [{ productId: 'p_5',  quantity: 1 }],                                   total: 179.99,  status: 'COMPLETED', timestamp: new Date(Date.now() - 1000 * 60 * 40).toISOString() },
    { id: 'o_4',  userId: 'u_5',  items: [{ productId: 'p_1',  quantity: 1 }],                                   total: 899.99,  status: 'COMPLETED', timestamp: new Date(Date.now() - 1000 * 60 * 35).toISOString() },
    { id: 'o_5',  userId: 'u_6',  items: [{ productId: 'p_5',  quantity: 2 }],                                   total: 359.98,  status: 'COMPLETED', timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString() },
    { id: 'o_6',  userId: 'u_7',  items: [{ productId: 'p_2',  quantity: 1 }],                                   total: 499.00,  status: 'COMPLETED', timestamp: new Date(Date.now() - 1000 * 60 * 25).toISOString() },
    { id: 'o_7',  userId: 'u_8',  items: [{ productId: 'p_10', quantity: 1 }],                                   total: 1299.00, status: 'PENDING',   timestamp: new Date(Date.now() - 1000 * 60 * 20).toISOString() },
    { id: 'o_8',  userId: 'u_9',  items: [{ productId: 'p_17', quantity: 1 }],                                   total: 399.00,  status: 'SHIPPED',   timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString() },
    { id: 'o_9',  userId: 'u_10', items: [{ productId: 'p_5',  quantity: 1 }],                                   total: 179.99,  status: 'COMPLETED', timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString() },
    { id: 'o_10', userId: 'u_11', items: [{ productId: 'p_2',  quantity: 1 }, { productId: 'p_14', quantity: 1 }], total: 788.00,  status: 'COMPLETED', timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString() },
    { id: 'o_11', userId: 'u_12', items: [{ productId: 'p_9',  quantity: 1 }, { productId: 'p_11', quantity: 2 }], total: 338.97,  status: 'COMPLETED', timestamp: new Date(Date.now() - 1000 * 60 * 2).toISOString() },
  ];

  async getProducts(): Promise<Product[]> {
    return Promise.resolve([...this.products]);
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return Promise.resolve(this.products.find(p => p.id === id));
  }

  async addEvent(event: Omit<TrackerEvent, 'id' | 'timestamp'>): Promise<string> {
    const newEvent: TrackerEvent = {
      ...event,
      id: uuidv4(),
      timestamp: new Date().toISOString()
    };
    this.events.push(newEvent);
    return newEvent.id;
  }

  async getEvents(): Promise<TrackerEvent[]> {
    return Promise.resolve([...this.events]);
  }

  async createOrder(order: Omit<Order, 'id' | 'timestamp' | 'status'>): Promise<string> {
    const newOrder: Order = {
      ...order,
      id: uuidv4(),
      timestamp: new Date().toISOString(),
      status: 'COMPLETED'
    };
    this.orders.push(newOrder);
    await this.triggerOrderFulfillment(newOrder);
    return newOrder.id;
  }

  async getOrders(): Promise<Order[]> {
    return Promise.resolve([...this.orders]);
  }

  private async triggerOrderFulfillment(order: Order) {
    for (const item of order.items) {
      const productIndex = this.products.findIndex(p => p.id === item.productId);
      if (productIndex !== -1) {
        this.products[productIndex].stockCount -= item.quantity;
        if (this.products[productIndex].stockCount < 10) {
          await this.addEvent({
            userId: 'SYSTEM',
            eventType: 'STOCK_ANOMALY',
            metadata: {
              productId: this.products[productIndex].id,
              message: `${this.products[productIndex].name}: Stock dropped below critical threshold (Current: ${this.products[productIndex].stockCount})`
            }
          });
        }
      }
    }
  }
}

declare global {
  var _mockDb: MockNoSQLDatabase | undefined;
}

export const db = global._mockDb || new MockNoSQLDatabase();
if (process.env.NODE_ENV !== 'production') {
  global._mockDb = db;
}
