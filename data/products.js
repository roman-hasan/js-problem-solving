export const products = [
  {
    id: 101,
    name: "MacBook Pro 14",
    slug: "macbook-pro-14",
    brand: {
      id: 1,
      name: "Apple",
    },
    category: {
      id: 10,
      name: "Laptops",
      parent: "Computers",
    },
    description: "Apple MacBook Pro with M3 Pro chip.",
    status: "active",
    pricing: {
      currency: "BDT",
      regularPrice: 245000,
      salePrice: 229000,
      taxRate: 5,
    },
    variants: [
      {
        id: "MBP-14-512",
        sku: "APL-MBP14-512",
        name: "16GB RAM / 512GB SSD",
        attributes: {
          ram: "16GB",
          storage: "512GB",
          color: "Space Black",
        },
        price: 229000,
        stock: 8,
      },
      {
        id: "MBP-14-1TB",
        sku: "APL-MBP14-1TB",
        name: "18GB RAM / 1TB SSD",
        attributes: {
          ram: "18GB",
          storage: "1TB",
          color: "Silver",
        },
        price: 259000,
        stock: 0,
      },
    ],
    inventory: {
      warehouses: [
        { id: "WH-01", location: "Dhaka", quantity: 5 },
        { id: "WH-02", location: "Chattogram", quantity: 3 },
      ],
    },
    rating: {
      average: 4.8,
      count: 124,
    },
    tags: ["laptop", "apple", "professional"],
    createdAt: "2026-01-12",
  },

  {
    id: 102,
    name: "Samsung Galaxy S25 Ultra",
    slug: "samsung-galaxy-s25-ultra",
    brand: {
      id: 2,
      name: "Samsung",
    },
    category: {
      id: 20,
      name: "Smartphones",
      parent: "Electronics",
    },
    description: "Samsung flagship smartphone.",
    status: "active",
    pricing: {
      currency: "BDT",
      regularPrice: 165000,
      salePrice: 155000,
      taxRate: 5,
    },
    variants: [
      {
        id: "SGS25-256",
        sku: "SAM-S25U-256",
        name: "12GB RAM / 256GB",
        attributes: {
          ram: "12GB",
          storage: "256GB",
          color: "Titanium Gray",
        },
        price: 155000,
        stock: 12,
      },
      {
        id: "SGS25-512",
        sku: "SAM-S25U-512",
        name: "12GB RAM / 512GB",
        attributes: {
          ram: "12GB",
          storage: "512GB",
          color: "Titanium Black",
        },
        price: 175000,
        stock: 4,
      },
      {
        id: "SGS25-1TB",
        sku: "SAM-S25U-1TB",
        name: "12GB RAM / 1TB",
        attributes: {
          ram: "12GB",
          storage: "1TB",
          color: "Titanium Silver",
        },
        price: 195000,
        stock: 0,
      },
    ],
    inventory: {
      warehouses: [
        { id: "WH-01", location: "Dhaka", quantity: 10 },
        { id: "WH-03", location: "Sylhet", quantity: 6 },
      ],
    },
    rating: {
      average: 4.7,
      count: 89,
    },
    tags: ["smartphone", "samsung", "android"],
    createdAt: "2026-02-05",
  },

  {
    id: 103,
    name: "Sony WH-1000XM5",
    slug: "sony-wh-1000xm5",
    brand: {
      id: 3,
      name: "Sony",
    },
    category: {
      id: 30,
      name: "Headphones",
      parent: "Audio",
    },
    description: "Wireless noise-cancelling headphones.",
    status: "active",
    pricing: {
      currency: "BDT",
      regularPrice: 42000,
      salePrice: 38500,
      taxRate: 5,
    },
    variants: [
      {
        id: "SONY-XM5-BLK",
        sku: "SNY-XM5-BLK",
        name: "Black",
        attributes: {
          color: "Black",
          connectivity: "Bluetooth",
        },
        price: 38500,
        stock: 15,
      },
      {
        id: "SONY-XM5-SLV",
        sku: "SNY-XM5-SLV",
        name: "Silver",
        attributes: {
          color: "Silver",
          connectivity: "Bluetooth",
        },
        price: 40000,
        stock: 7,
      },
    ],
    inventory: {
      warehouses: [
        { id: "WH-02", location: "Chattogram", quantity: 12 },
        { id: "WH-03", location: "Sylhet", quantity: 10 },
      ],
    },
    rating: {
      average: 4.6,
      count: 210,
    },
    tags: ["headphones", "sony", "wireless"],
    createdAt: "2025-11-20",
  },

  {
    id: 104,
    name: "Logitech MX Master 3S",
    slug: "logitech-mx-master-3s",
    brand: {
      id: 4,
      name: "Logitech",
    },
    category: {
      id: 40,
      name: "Computer Accessories",
      parent: "Accessories",
    },
    description: "Wireless ergonomic productivity mouse.",
    status: "active",
    pricing: {
      currency: "BDT",
      regularPrice: 13500,
      salePrice: 11900,
      taxRate: 5,
    },
    variants: [
      {
        id: "LGT-MX3S-GR",
        sku: "LOG-MX3S-GR",
        name: "Graphite",
        attributes: {
          color: "Graphite",
          connectivity: "Bluetooth",
        },
        price: 11900,
        stock: 20,
      },
      {
        id: "LGT-MX3S-WH",
        sku: "LOG-MX3S-WH",
        name: "Pale Gray",
        attributes: {
          color: "Pale Gray",
          connectivity: "Bluetooth",
        },
        price: 12500,
        stock: 0,
      },
    ],
    inventory: {
      warehouses: [
        { id: "WH-01", location: "Dhaka", quantity: 12 },
        { id: "WH-02", location: "Chattogram", quantity: 8 },
      ],
    },
    rating: {
      average: 4.5,
      count: 76,
    },
    tags: ["mouse", "logitech", "accessories"],
    createdAt: "2026-03-18",
  },

  {
    id: 105,
    name: "Dell UltraSharp U2723QE",
    slug: "dell-ultrasharp-u2723qe",
    brand: {
      id: 5,
      name: "Dell",
    },
    category: {
      id: 50,
      name: "Monitors",
      parent: "Computers",
    },
    description: "27-inch 4K USB-C professional monitor.",
    status: "inactive",
    pricing: {
      currency: "BDT",
      regularPrice: 85000,
      salePrice: null,
      taxRate: 5,
    },
    variants: [
      {
        id: "DELL-U2723-BLK",
        sku: "DEL-U2723-BLK",
        name: "Standard Edition",
        attributes: {
          size: "27 inch",
          resolution: "4K",
          color: "Black",
        },
        price: 85000,
        stock: 0,
      },
    ],
    inventory: {
      warehouses: [{ id: "WH-01", location: "Dhaka", quantity: 0 }],
    },
    rating: null,
    tags: ["monitor", "dell", "4k"],
    createdAt: "2025-09-10",
  },
];
