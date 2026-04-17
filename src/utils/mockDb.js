const INITIAL_PRODUCTS = [
  {
    id: "p1",
    name: "Apple iPhone 15 Pro Max",
    brand: "Apple",
    condition: "used",
    price: 155000,
    storage: "256GB",
    color: "Natural Titanium",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=800",
    description: "Peak flagship. Mint condition, zero scratches. 100% genuine parts.",
    batteryHealth: 99,
    isNeverOpened: true,
    isWaterproof: true,
    specs: "6.7-inch Super Retina XDR, A17 Pro Chip, Pro Camera System with 5x Telephoto, Action Button, USB-C."
  },
  {
    id: "p2",
    name: "Apple iPhone 15 Pro",
    brand: "Apple",
    condition: "used",
    price: 132000,
    storage: "128GB",
    color: "Blue Titanium",
    image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&q=80&w=800",
    description: "Compact titanium flagship. Excellent ergonomics and legendary performance.",
    batteryHealth: 97,
    isNeverOpened: true,
    isWaterproof: true,
    specs: "6.1-inch Super Retina XDR, A17 Pro Chip, Pro Camera System, USB-C."
  },
  {
    id: "p3",
    name: "Apple iPhone 14 Pro Max",
    brand: "Apple",
    condition: "used",
    price: 108000,
    storage: "256GB",
    color: "Space Black",
    image: "https://images.unsplash.com/photo-1673332788294-73c71996c460?auto=format&fit=crop&q=80&w=800",
    description: "The Dynamic Island debut. Still runs like a beast today.",
    batteryHealth: 91,
    isNeverOpened: true,
    isWaterproof: true,
    specs: "6.7-inch OLED, A16 Bionic, 48MP Camera, Always-On Display."
  },
  {
    id: "p4",
    name: "Apple iPhone 14 Pro",
    brand: "Apple",
    condition: "used",
    price: 95000,
    storage: "128GB",
    color: "Deep Purple",
    image: "https://images.unsplash.com/photo-1663499482523-1c0c1bae4ce1?auto=format&fit=crop&q=80&w=800",
    description: "The pro choice in deep purple. Compact beast with triple cameras.",
    batteryHealth: 93,
    isNeverOpened: true,
    isWaterproof: true,
    specs: "6.1-inch OLED, A16 Bionic, Dynamic Island, 2000 nits brightness."
  },
  {
    id: "p5",
    name: "Apple iPhone 14 Plus",
    brand: "Apple",
    condition: "used",
    price: 75000,
    storage: "128GB",
    color: "Blue",
    image: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?auto=format&fit=crop&q=80&w=800",
    description: "Best battery life of 2023. Massive screen for entertainment.",
    batteryHealth: 95,
    isNeverOpened: true,
    isWaterproof: true,
    specs: "6.7-inch OLED, A15 Bionic, Dual 12MP System, Ultra-Wide."
  },
  {
    id: "p6",
    name: "Apple iPhone 14",
    brand: "Apple",
    condition: "used",
    price: 68000,
    storage: "128GB",
    color: "Starlight",
    image: "https://images.unsplash.com/photo-1663499482523-1c0c1bae4ce1?auto=format&fit=crop&q=80&w=800",
    description: "Reliable daily driver. Starlight color looks stunning in person.",
    batteryHealth: 94,
    isNeverOpened: true,
    isWaterproof: true,
    specs: "6.1-inch OLED, A15 Bionic with 5-core GPU, Action Mode Video."
  },
  {
    id: "p7",
    name: "Apple iPhone 13 Pro Max",
    brand: "Apple",
    condition: "used",
    price: 88000,
    storage: "128GB",
    color: "Sierra Blue",
    image: "https://images.unsplash.com/photo-1635817216694-df0718b57116?auto=format&fit=crop&q=80&w=800",
    description: "Legendary Sierra Blue. ProMotion 120Hz display is butter smooth.",
    batteryHealth: 88,
    isNeverOpened: true,
    isWaterproof: true,
    specs: "6.7-inch 120Hz ProMotion, A15 Bionic, 3x Optical Zoom."
  },
  {
    id: "p8",
    name: "Apple iPhone 13 Pro",
    brand: "Apple",
    condition: "used",
    price: 78000,
    storage: "128GB",
    color: "Graphite",
    image: "https://images.unsplash.com/photo-16348436168-de43ad0db179?auto=format&fit=crop&q=80&w=800",
    description: "Professional grade performance in a pocketable size.",
    batteryHealth: 89,
    isNeverOpened: true,
    isWaterproof: true,
    specs: "6.1-inch 120Hz ProMotion, A15 Bionic, LiDAR Scanner."
  },
  {
    id: "p9",
    name: "Apple iPhone 13",
    brand: "Apple",
    condition: "used",
    price: 54000,
    storage: "128GB",
    color: "Midnight",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=800",
    description: "Most popular choice. Great balance of power and value.",
    batteryHealth: 87,
    isNeverOpened: true,
    isWaterproof: true,
    specs: "6.1-inch OLED, A15 Bionic, Cine mode video."
  },
  {
    id: "p10",
    name: "Apple iPhone 13 Mini",
    brand: "Apple",
    condition: "used",
    price: 45000,
    storage: "128GB",
    color: "Pink",
    image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&q=80&w=800",
    description: "Smallest powerhouse ever. Perfect for compact phone fans.",
    batteryHealth: 88,
    isNeverOpened: true,
    isWaterproof: true,
    specs: "5.4-inch OLED, A15 Bionic, Dual 12MP Cameras."
  },
  {
    id: "p11",
    name: "Apple iPhone 12 Pro Max",
    brand: "Apple",
    condition: "used",
    price: 68000,
    storage: "128GB",
    color: "Gold",
    image: "https://images.unsplash.com/photo-1607936854279-55e8a4c6488d?auto=format&fit=crop&q=80&w=800",
    description: "The original flat design return. Iconic gold finish.",
    batteryHealth: 85,
    isNeverOpened: false,
    isWaterproof: true,
    specs: "6.7-inch OLED, A14 Bionic, Dolby Vision Recording."
  },
  {
    id: "p12",
    name: "Apple iPhone 12 Pro",
    brand: "Apple",
    condition: "used",
    price: 58000,
    storage: "128GB",
    color: "Pacific Blue",
    image: "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&q=80&w=800",
    description: "First Pro iPhone with 5G. Pacific Blue remains a fan favorite.",
    batteryHealth: 84,
    isNeverOpened: true,
    isWaterproof: true,
    specs: "6.1-inch OLED, A14 Bionic, Night mode portraits."
  },
  {
    id: "p13",
    name: "Apple iPhone 12",
    brand: "Apple",
    condition: "used",
    price: 42000,
    storage: "64GB",
    color: "White",
    image: "https://images.unsplash.com/photo-1621330396173-e41b1cafd17f?auto=format&fit=crop&q=80&w=800",
    description: "Classic design, 5G ready. Excellent budget flagship choice.",
    batteryHealth: 86,
    isNeverOpened: true,
    isWaterproof: true,
    specs: "6.1-inch Super Retina XDR, A14 Bionic, MagSafe Support."
  },
  {
    id: "p14",
    name: "Apple iPhone 11 Pro Max",
    brand: "Apple",
    condition: "used",
    price: 52000,
    storage: "256GB",
    color: "Midnight Green",
    image: "https://images.unsplash.com/photo-1570126688035-1e6adadb620d?auto=format&fit=crop&q=80&w=800",
    description: "Midnight Green still looks elite. Solid battery life and display.",
    batteryHealth: 83,
    isNeverOpened: false,
    isWaterproof: false,
    specs: "6.5-inch OLED, A13 Bionic, Triple 12MP Ultra-Wide system."
  },
  {
    id: "p15",
    name: "Apple iPhone 11",
    brand: "Apple",
    condition: "used",
    price: 33000,
    storage: "128GB",
    color: "Yellow",
    image: "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&q=80&w=800",
    description: "The entry flagship. Vibrant colors and excellent reliability.",
    batteryHealth: 85,
    isNeverOpened: false,
    isWaterproof: false,
    specs: "6.1-inch LCD, A13 Bionic, Dual camera system."
  },
  {
    id: "p16",
    name: "Apple iPhone SE (2022)",
    brand: "Apple",
    condition: "used",
    price: 28000,
    storage: "64GB",
    color: "(PRODUCT)RED",
    image: "https://images.unsplash.com/photo-1603891128711-11b4b03bb138?auto=format&fit=crop&q=80&w=800",
    description: "Pocket size rocket. Touch ID and A15 chip in a classic shell.",
    batteryHealth: 96,
    isNeverOpened: true,
    isWaterproof: true,
    specs: "4.7-inch LCD, A15 Bionic, 5G Support, Touch ID."
  }
];

export const mockDb = {
  initialize() {
    // If we want to force-update seeds for existing users during this dev phase:
    // localStorage.removeItem('fmm_products'); 
    if (!localStorage.getItem('fmm_products')) {
      localStorage.setItem('fmm_products', JSON.stringify(INITIAL_PRODUCTS));
    }
    if (!localStorage.getItem('fmm_orders')) {
      localStorage.setItem('fmm_orders', JSON.stringify([]));
    }
  },

  getProducts() {
    return JSON.parse(localStorage.getItem('fmm_products') || '[]');
  },

  getProductById(id) {
    return this.getProducts().find(p => p.id === id);
  },

  saveProducts(products) {
    localStorage.setItem('fmm_products', JSON.stringify(products));
  },

  addProduct(product) {
    const products = this.getProducts();
    const newProduct = { 
      ...product, 
      id: `p${Date.now()}`,
      batteryHealth: product.batteryHealth || 100,
      isNeverOpened: product.isNeverOpened ?? true,
      isWaterproof: product.isWaterproof ?? true,
      specs: product.specs || "Standard specifications."
    };
    products.push(newProduct);
    this.saveProducts(products);
    return newProduct;
  },

  deleteProduct(id) {
    const products = this.getProducts().filter(p => p.id !== id);
    this.saveProducts(products);
  },

  updateProduct(id, updatedData) {
    let products = this.getProducts();
    products = products.map(p => p.id === id ? { ...p, ...updatedData } : p);
    this.saveProducts(products);
  },

  getOrders() {
    return JSON.parse(localStorage.getItem('fmm_orders') || '[]');
  },

  saveOrders(orders) {
    localStorage.setItem('fmm_orders', JSON.stringify(orders));
  },

  addOrder(orderData) {
    const orders = this.getOrders();
    const newOrder = {
      id: `ORD${Math.floor(Math.random() * 1000000)}`,
      date: new Date().toISOString(),
      status: 'pending',
      ...orderData
    };
    orders.unshift(newOrder); // Add to beginning
    this.saveOrders(orders);
    return newOrder;
  },

  updateOrderStatus(orderId, status) {
    let orders = this.getOrders();
    orders = orders.map(o => o.id === orderId ? { ...o, status } : o);
    this.saveOrders(orders);
  }
};
