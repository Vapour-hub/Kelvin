const PRODUCTS = [
  // Phones
  { id: 1, name: "Galaxy A15 Smartphone", category: "Phones", price: 1800, hue: 210, featured: true, image:"images/sam.jpg", description: "6.5in display, 128GB storage, 50MP camera." },
  { id: 2, name: "iPhone 13", category: "Phones", price: 3200, hue: 10, featured: true, image: "images/iphone.jpg", description: "128GB, dual camera, all-day battery." },
  { id: 3, name: "Tecno Spark 20", category: "Phones", price: 1400, hue: 140, featured: false, image:"images/tecno.jpg", description: "6.6in screen, 256GB, 5000mAh battery." },
  { id: 4, name: "Redmi Note 13", category: "Phones", price: 2100, hue: 24, featured: false, image:"images/redmi.jpg", description: "AMOLED display, 108MP camera." },

  // Laptops
  { id: 5, name: "HP 15 Laptop", category: "Laptops", price: 6500, hue: 190, featured: true, image:"images/hp.jpg", description: "Core i5, 8GB RAM, 512GB SSD." },
  { id: 6, name: "Dell Inspiron 14", category: "Laptops", price: 5200, hue: 260, featured: false, image:"images/dell.jpg", description: "Core i5, 16GB RAM, 512GB SSD." },
  { id: 7, name: "Lenovo IdeaPad 3", category: "Laptops", price: 8000, hue: 330, featured: true, image:"images/lenovo.jpg", description: "Ryzen 5, 8GB RAM, 256GB SSD." },
  { id: 8, name: "MacBook Air M1", category: "Laptops", price: 13000, hue: 45, featured: false, image:"images/mac.jpg", description: "13in Retina display, 8GB RAM, 256GB SSD." },

  // Accessories
  { id: 9, name: "Wireless Earbuds", category: "Accessories", price: 120, hue: 90, featured: true, image:"images/air.jpg", description: "Bluetooth 5.3, 24 hour charging case." },
  { id: 10, name: "Fast Phone Charger", category: "Accessories", price: 90, hue: 16, featured: false, image:"images/charger.jpg", description: "25W USB-C charger with cable." },
  { id: 11, name: "Power Bank 20000mAh", category: "Accessories", price: 280, hue: 110, featured: false, image:"images/bank.jpg", description: "Dual USB output, LED display." },
  { id: 12, name: "Wireless Mouse", category: "Accessories", price: 120, hue: 200, featured: false, image:"images/mouse.jpg", description: "2.4GHz, silent click, USB receiver." },
  { id: 13, name: "Laptop Backpack", category: "Accessories", price: 350, hue: 50, featured: false, image:"images/bag.jpg", description: "Fits up to 15.6in, water resistant." },
  { id: 14, name: "Phone Case & Screen Guard", category: "Accessories", price: 60, hue: 300, featured: false, image:"images/case.jpg", description: "Shockproof case with tempered glass." },

  // Home appliances
  { id: 15, name: "Electric Kettle", category: "Appliances", price: 170, hue: 32, featured: false, image:"images/kettle.jpg", description: "1.7L stainless steel, auto shut-off." },
  { id: 16, name: "Blender", category: "Appliances", price: 120, hue: 340, featured: false, image:"images/blend.jpg", description: "600W with a 1.5L glass jug." },
  { id: 17, name: "Smart TV 43in", category: "Appliances", price: 3200, hue: 220, featured: false, image:"images/tv.jpg", description: "Full HD with built-in streaming apps." },
  { id: 18, name: "Standing Fan", category: "Appliances", price: 450, hue: 170, featured: false, image:"images/fan.jpg", description: "3 speeds, adjustable height." },
];


const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
  return "GH₵" + n.toFixed(2);
}

// Builds the image area for a product card (real image or placeholder).
function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">${productMedia(p)}</div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}
