export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'Staff' | 'Accountant';
  avatar: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  image: string;
  lowStockThreshold: number;
}

export interface Invoice {
  id: string;
  customerId: string;
  customerName: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  dueDate: string;
  issueDate: string;
}

export interface PurchaseOrder {
  id: string;
  supplierId: string;
  supplierName: string;
  amount: number;
  status: 'Draft' | 'Pending' | 'Approved' | 'Received';
  orderDate: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  totalRevenue: number;
}
