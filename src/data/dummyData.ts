// Dummy product data for the Inventory Dashboard
export interface Product {
  id: number;
  name: string;
  sku: string;
  category: string;
  supplier: string;
  quantity: number;
  minQuantity: number;
  unitPrice: number;
  totalValue: number;
  warehouse: string;
  location: string;
  lastUpdated: string;
  status: 'in-stock' | 'low-stock' | 'out-of-stock';
}

export const products: Product[] = [
  { id: 1, name: 'Wireless Mouse', sku: 'WM-001', category: 'Electronics', supplier: 'TechSource Inc.', quantity: 450, minQuantity: 100, unitPrice: 29.99, totalValue: 13495.50, warehouse: 'Warehouse A', location: 'A-12-3', lastUpdated: '2026-04-01', status: 'in-stock' },
  { id: 2, name: 'USB-C Hub', sku: 'UH-015', category: 'Electronics', supplier: 'ConnectPro', quantity: 78, minQuantity: 50, unitPrice: 49.99, totalValue: 3899.22, warehouse: 'Warehouse A', location: 'A-05-1', lastUpdated: '2026-03-28', status: 'in-stock' },
  { id: 3, name: 'Mechanical Keyboard', sku: 'MK-008', category: 'Electronics', supplier: 'TechSource Inc.', quantity: 23, minQuantity: 30, unitPrice: 89.99, totalValue: 2069.77, warehouse: 'Warehouse B', location: 'B-03-2', lastUpdated: '2026-04-02', status: 'low-stock' },
  { id: 4, name: 'Monitor Stand', sku: 'MS-022', category: 'Accessories', supplier: 'DeskFit Co.', quantity: 0, minQuantity: 15, unitPrice: 34.99, totalValue: 0, warehouse: 'Warehouse B', location: 'B-08-1', lastUpdated: '2026-03-25', status: 'out-of-stock' },
  { id: 5, name: 'Webcam HD 1080p', sku: 'WC-003', category: 'Electronics', supplier: 'VisionTech', quantity: 156, minQuantity: 40, unitPrice: 59.99, totalValue: 9358.44, warehouse: 'Warehouse A', location: 'A-15-2', lastUpdated: '2026-04-01', status: 'in-stock' },
  { id: 6, name: 'Desk Lamp LED', sku: 'DL-041', category: 'Furniture', supplier: 'LightWorks', quantity: 89, minQuantity: 25, unitPrice: 24.99, totalValue: 2224.11, warehouse: 'Warehouse C', location: 'C-02-3', lastUpdated: '2026-03-30', status: 'in-stock' },
  { id: 7, name: 'Ergonomic Chair', sku: 'EC-005', category: 'Furniture', supplier: 'DeskFit Co.', quantity: 12, minQuantity: 10, unitPrice: 349.99, totalValue: 4199.88, warehouse: 'Warehouse C', location: 'C-01-1', lastUpdated: '2026-04-01', status: 'in-stock' },
  { id: 8, name: 'Standing Desk Frame', sku: 'SD-011', category: 'Furniture', supplier: 'DeskFit Co.', quantity: 7, minQuantity: 8, unitPrice: 279.99, totalValue: 1959.93, warehouse: 'Warehouse C', location: 'C-01-2', lastUpdated: '2026-03-29', status: 'low-stock' },
  { id: 9, name: 'Noise Cancelling Headphones', sku: 'NC-002', category: 'Electronics', supplier: 'SoundMax', quantity: 234, minQuantity: 50, unitPrice: 199.99, totalValue: 46797.66, warehouse: 'Warehouse A', location: 'A-20-1', lastUpdated: '2026-04-02', status: 'in-stock' },
  { id: 10, name: 'Laptop Sleeve 15"', sku: 'LS-018', category: 'Accessories', supplier: 'CarryAll', quantity: 312, minQuantity: 60, unitPrice: 19.99, totalValue: 6236.88, warehouse: 'Warehouse B', location: 'B-12-3', lastUpdated: '2026-03-31', status: 'in-stock' },
  { id: 11, name: 'HDMI Cable 6ft', sku: 'HC-007', category: 'Accessories', supplier: 'ConnectPro', quantity: 5, minQuantity: 100, unitPrice: 8.99, totalValue: 44.95, warehouse: 'Warehouse A', location: 'A-02-1', lastUpdated: '2026-04-02', status: 'low-stock' },
  { id: 12, name: 'Wireless Charger', sku: 'WC-019', category: 'Electronics', supplier: 'TechSource Inc.', quantity: 0, minQuantity: 25, unitPrice: 39.99, totalValue: 0, warehouse: 'Warehouse B', location: 'B-05-2', lastUpdated: '2026-03-22', status: 'out-of-stock' },
  { id: 13, name: 'Whiteboard 48x36', sku: 'WB-009', category: 'Office', supplier: 'OfficeMax Pro', quantity: 45, minQuantity: 10, unitPrice: 69.99, totalValue: 3149.55, warehouse: 'Warehouse C', location: 'C-07-1', lastUpdated: '2026-03-27', status: 'in-stock' },
  { id: 14, name: 'Printer Paper A4 (Ream)', sku: 'PP-001', category: 'Office', supplier: 'OfficeMax Pro', quantity: 890, minQuantity: 200, unitPrice: 12.99, totalValue: 11561.10, warehouse: 'Warehouse C', location: 'C-15-2', lastUpdated: '2026-04-01', status: 'in-stock' },
  { id: 15, name: 'Ethernet Cable Cat6 10ft', sku: 'EC-025', category: 'Accessories', supplier: 'ConnectPro', quantity: 0, minQuantity: 75, unitPrice: 6.99, totalValue: 0, warehouse: 'Warehouse B', location: 'B-01-3', lastUpdated: '2026-03-20', status: 'out-of-stock' },
  { id: 16, name: 'Surge Protector 8-Outlet', sku: 'SP-012', category: 'Accessories', supplier: 'PowerGuard', quantity: 67, minQuantity: 20, unitPrice: 29.99, totalValue: 2009.33, warehouse: 'Warehouse A', location: 'A-08-1', lastUpdated: '2026-03-31', status: 'in-stock' },
  { id: 17, name: 'Presentation Clicker', sku: 'PC-016', category: 'Electronics', supplier: 'VisionTech', quantity: 18, minQuantity: 15, unitPrice: 24.99, totalValue: 449.82, warehouse: 'Warehouse B', location: 'B-09-2', lastUpdated: '2026-03-28', status: 'in-stock' },
  { id: 18, name: 'Desk Organizer', sku: 'DO-033', category: 'Office', supplier: 'OfficeMax Pro', quantity: 134, minQuantity: 30, unitPrice: 15.99, totalValue: 2142.66, warehouse: 'Warehouse C', location: 'C-04-3', lastUpdated: '2026-04-02', status: 'in-stock' },
];

export interface WarehouseInfo {
  id: string;
  name: string;
  location: string;
  capacity: number;
  currentItems: number;
  manager: string;
}

export const warehouses: WarehouseInfo[] = [
  { id: 'WA', name: 'Warehouse A', location: 'Portland, OR', capacity: 5000, currentItems: 1045, manager: 'Alice Chen' },
  { id: 'WB', name: 'Warehouse B', location: 'Austin, TX', capacity: 4000, currentItems: 180, manager: 'Bob Martinez' },
  { id: 'WC', name: 'Warehouse C', location: 'Denver, CO', capacity: 3000, currentItems: 1170, manager: 'Carol Kim' },
];

export interface ActivityLog {
  id: number;
  action: string;
  productName: string;
  quantity: number;
  warehouse: string;
  user: string;
  timestamp: string;
  type: 'restock' | 'sale' | 'adjustment' | 'transfer';
}

export const activityLogs: ActivityLog[] = [
  { id: 1, action: 'Restocked', productName: 'Printer Paper A4 (Ream)', quantity: 500, warehouse: 'Warehouse C', user: 'Alice Chen', timestamp: '2026-04-02 09:15', type: 'restock' },
  { id: 2, action: 'Sold', productName: 'Noise Cancelling Headphones', quantity: -12, warehouse: 'Warehouse A', user: 'Bob Martinez', timestamp: '2026-04-02 08:43', type: 'sale' },
  { id: 3, action: 'Transferred', productName: 'Webcam HD 1080p', quantity: -30, warehouse: 'Warehouse A', user: 'Carol Kim', timestamp: '2026-04-01 16:20', type: 'transfer' },
  { id: 4, action: 'Restocked', productName: 'Laptop Sleeve 15"', quantity: 200, warehouse: 'Warehouse B', user: 'Alice Chen', timestamp: '2026-04-01 14:05', type: 'restock' },
  { id: 5, action: 'Adjustment', productName: 'Mechanical Keyboard', quantity: -3, warehouse: 'Warehouse B', user: 'Bob Martinez', timestamp: '2026-04-01 11:30', type: 'adjustment' },
  { id: 6, action: 'Sold', productName: 'Wireless Mouse', quantity: -25, warehouse: 'Warehouse A', user: 'Carol Kim', timestamp: '2026-04-01 10:12', type: 'sale' },
  { id: 7, action: 'Restocked', productName: 'HDMI Cable 6ft', quantity: 10, warehouse: 'Warehouse A', user: 'Alice Chen', timestamp: '2026-03-31 15:45', type: 'restock' },
  { id: 8, action: 'Sold', productName: 'Ergonomic Chair', quantity: -2, warehouse: 'Warehouse C', user: 'Bob Martinez', timestamp: '2026-03-31 13:20', type: 'sale' },
];
