import { Product, Invoice, PurchaseOrder, Customer, User } from '@/types';

export const users: User[] = [
  { id: '1', name: 'Sarah Johnson', email: 'sarah@company.com', role: 'Admin', avatar: 'https://d64gsuwffb70l.cloudfront.net/690b400aae5f07f420e57406_1762345028956_16c6626e.webp' },
  { id: '2', name: 'Michael Chen', email: 'michael@company.com', role: 'Manager', avatar: 'https://d64gsuwffb70l.cloudfront.net/690b400aae5f07f420e57406_1762345030724_40f5a251.webp' },
  { id: '3', name: 'Emma Davis', email: 'emma@company.com', role: 'Staff', avatar: 'https://d64gsuwffb70l.cloudfront.net/690b400aae5f07f420e57406_1762345032479_3a0e0c97.webp' },
  { id: '4', name: 'James Wilson', email: 'james@company.com', role: 'Accountant', avatar: 'https://d64gsuwffb70l.cloudfront.net/690b400aae5f07f420e57406_1762345034335_bf3200ce.webp' },
];

export const products: Product[] = [
  { id: 'P001', name: 'Wireless Mouse', sku: 'WM-001', category: 'Electronics', price: 29.99, stock: 150, image: 'https://d64gsuwffb70l.cloudfront.net/690b400aae5f07f420e57406_1762345038610_7156a955.webp', lowStockThreshold: 20 },
  { id: 'P002', name: 'USB-C Cable', sku: 'UC-002', category: 'Accessories', price: 12.99, stock: 300, image: 'https://d64gsuwffb70l.cloudfront.net/690b400aae5f07f420e57406_1762345038610_7156a955.webp', lowStockThreshold: 50 },
  { id: 'P003', name: 'Laptop Stand', sku: 'LS-003', category: 'Furniture', price: 45.99, stock: 75, image: 'https://d64gsuwffb70l.cloudfront.net/690b400aae5f07f420e57406_1762345038610_7156a955.webp', lowStockThreshold: 15 },
  { id: 'P004', name: 'Desk Lamp', sku: 'DL-004', category: 'Lighting', price: 34.99, stock: 12, image: 'https://d64gsuwffb70l.cloudfront.net/690b400aae5f07f420e57406_1762345038610_7156a955.webp', lowStockThreshold: 20 },
];
