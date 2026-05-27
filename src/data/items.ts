export type Category = "Accessories" | "Displays";

export type Product = {
  id: number;
  name: string;
  category: Category;
  price: number;
  inStock: boolean;
};

export const productItems: Product[] = [
  { id: 1, name: "Wireless Mouse", category: "Accessories", price: 19.99, inStock: true },
  { id: 2, name: "Mechanical Keyboard", category: "Accessories", price: 59.99, inStock: false },
  { id: 3, name: "4K Monitor", category: "Displays", price: 299.99, inStock: true },
  { id: 4, name: "USB C Hub", category: "Accessories", price: 29.99, inStock: true },
  { id: 5, name: "Laptop Stand", category: "Accessories", price: 39.99, inStock: false },

  { id: 6, name: "Gaming Headset", category: "Accessories", price: 79.99, inStock: true },
  { id: 7, name: "Webcam HD", category: "Accessories", price: 49.99, inStock: true },
  { id: 8, name: "External SSD 1TB", category: "Accessories", price: 119.99, inStock: false },
  { id: 9, name: "External HDD 2TB", category: "Accessories", price: 89.99, inStock: true },
  { id: 10, name: "Ergonomic Chair", category: "Accessories", price: 199.99, inStock: true },

  { id: 11, name: "Office Desk", category: "Accessories", price: 249.99, inStock: false },
  { id: 12, name: "Smartphone Stand", category: "Accessories", price: 14.99, inStock: true },
  { id: 13, name: "Bluetooth Speaker", category: "Accessories", price: 45.99, inStock: true },
  { id: 14, name: "LED Desk Lamp", category: "Accessories", price: 24.99, inStock: true },
  { id: 15, name: "Graphics Tablet", category: "Accessories", price: 149.99, inStock: false },

  { id: 16, name: "27-inch Monitor", category: "Displays", price: 229.99, inStock: true },
  { id: 17, name: "32-inch Monitor", category: "Displays", price: 329.99, inStock: false },
  { id: 18, name: "Gaming Monitor 144Hz", category: "Displays", price: 399.99, inStock: true },
  { id: 19, name: "Portable Monitor", category: "Displays", price: 179.99, inStock: true },
  { id: 20, name: "Curved Monitor", category: "Displays", price: 279.99, inStock: false },

  { id: 21, name: "Wireless Charger", category: "Accessories", price: 19.99, inStock: true },
  { id: 22, name: "Power Bank 20000mAh", category: "Accessories", price: 34.99, inStock: true },
  { id: 23, name: "USB Flash Drive 128GB", category: "Accessories", price: 17.99, inStock: false },
  { id: 24, name: "Docking Station", category: "Accessories", price: 69.99, inStock: true },
  { id: 25, name: "Cable Organizer", category: "Accessories", price: 9.99, inStock: true },

  { id: 26, name: "MacBook Stand", category: "Accessories", price: 44.99, inStock: true },
  { id: 27, name: "Gaming Mouse Pad", category: "Accessories", price: 12.99, inStock: false },
  { id: 28, name: "Laptop Cooling Pad", category: "Accessories", price: 29.99, inStock: true },
  { id: 29, name: "Studio Microphone", category: "Accessories", price: 89.99, inStock: true },
  { id: 30, name: "Ring Light", category: "Accessories", price: 39.99, inStock: false },
];