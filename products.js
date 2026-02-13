// =====================================
// TESSA'S MALL — Product Catalog
// Easy to edit: Add products here only!
// =====================================

const products = [
  // === WOMEN WEAR ===
  {
    id: "W001",
    name: "Floral Summer Dress",
    price: 180,
    image: "images/test1.jpeg",
    category: "Women"
  },
  {
    id: "W002",
    name: "Elegant Evening Gown",
    price: 320,
    image: "images/test2.jpg",
    category: "Women"
  },
  {
    id: "W003",
    name: "Casual Denim Jacket",
    price: 150,
    image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=600",
    category: "Women"
  },
  {
    id: "W004",
    name: "High-Waisted Jeans",
    price: 140,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=600",
    category: "Women"
  },
  {
    id: "W005",
    name: "Silk Blouse",
    price: 165,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=600",
    category: "Women"
  },
  {
    id: "W006",
    name: "Summer Floral Skirt",
    price: 95,
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=600",
    category: "Women"
  },
  {
    id: "W007",
    name: "Cropped Hoodie",
    price: 110,
    image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=600",
    category: "Women"
  },
  {
    id: "W008",
    name: "Leather Handbag",
    price: 280,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600",
    category: "Women"
  },

  // === MEN WEAR ===
  {
    id: "M001",
    name: "Men's Casual Shirt",
    price: 120,
    image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=600",
    category: "Men"
  },
  {
    id: "M002",
    name: "Tailored Suit",
    price: 450,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=600",
    category: "Men"
  },
  {
    id: "M003",
    name: "Slim Fit Trousers",
    price: 135,
    image: "https://images.unsplash.com/photo-1594633313593-bab3825d0c9f?q=80&w=600",
    category: "Men"
  },
  {
    id: "M004",
    name: "Denim Jacket",
    price: 175,
    image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?q=80&w=600",
    category: "Men"
  },
  {
    id: "M005",
    name: "Classic Polo Shirt",
    price: 85,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600",
    category: "Men"
  },
  {
    id: "M006",
    name: "Leather Belt",
    price: 65,
    image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=600",
    category: "Men"
  },
  {
    id: "M007",
    name: "Men's Watch",
    price: 220,
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=600",
    category: "Men"
  },
  {
    id: "M008",
    name: "Sports Sneakers",
    price: 195,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600",
    category: "Men"
  },

  // === KIDS WEAR ===
  {
    id: "K001",
    name: "Kids Cartoon T-Shirt",
    price: 55,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=600",
    category: "Kids"
  },
  {
    id: "K002",
    name: "Kids Denim Overalls",
    price: 85,
    image: "https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?q=80&w=600",
    category: "Kids"
  },
  {
    id: "K003",
    name: "Kids Sneakers",
    price: 75,
    image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=600",
    category: "Kids"
  },
  {
    id: "K004",
    name: "Kids Winter Jacket",
    price: 120,
    image: "https://images.unsplash.com/photo-1545912302773-6c7c4151a131?q=80&w=600",
    category: "Kids"
  },
  {
    id: "K005",
    name: "Kids Cotton Dress",
    price: 70,
    image: "https://images.unsplash.com/photo-1618842676088-c4a6d2e9a64d?q=80&w=600",
    category: "Kids"
  },
  {
    id: "K006",
    name: "Kids Backpack",
    price: 60,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600",
    category: "Kids"
  }
];

// =====================================
// CONSOLE DEBUGGING - Production Ready
// =====================================

// Debug: Verify products array exists
console.log('%c📦 Products Debug Info', 'color: #ff4f9a; font-size: 14px; font-weight: bold;');
console.log('Products array exists:', typeof products !== 'undefined');
console.log('Total products:', products ? products.length : 0);

// Debug: Verify all products have valid images
if (products) {
  products.forEach((product, index) => {
    const hasValidImage = product.image && product.image.length > 0;
    console.log(`Product ${index + 1} (${product.name}):`, {
      id: product.id,
      name: product.name,
      image: product.image,
      imageDefined: !!product.image,
      imageValid: hasValidImage,
      category: product.category,
      price: product.price
    });
    
    if (!hasValidImage) {
      console.warn(`⚠️ Product "${product.name}" (${product.id}) has no image defined!`);
    }
  });
  
  console.log('%c✅ All products loaded successfully!', 'color: #27ae60; font-weight: bold;');
} else {
  console.error('❌ Products array is undefined! Check products.js loading.');
}

// =====================================
// HELPER FUNCTIONS
// =====================================

function getProductsByCategory(category) {
  return products.filter(p => p.category === category);
}

function getProductById(id) {
  return products.find(p => p.id === id);
}

function searchProducts(query) {
  const q = query.toLowerCase();
  return products.filter(p => 
    p.name.toLowerCase().includes(q) || 
    p.category.toLowerCase().includes(q)
  );
}

