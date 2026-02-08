(function () {
  const banners = [
    {
      kicker: "Hot Drop • Clothes",
      title: "Fresh Fits, Everyday Comfort",
      desc: "New arrivals in hoodies, tees, jeans & more. Style up your wardrobe.",
      ctaText: "Shop Clothes",
      category: "clothes",
      bg: "linear-gradient(135deg, rgba(243,182,198,.6), rgba(0,0,0,.08))"
    },
    {
      kicker: "Phones • Best Deals",
      title: "New iPhones + Apple Watches",
      desc: "Affordable iPhones + Apple Watches — pick your upgrade today.",
      ctaText: "Shop Phones",
      category: "phones",
      bg: "linear-gradient(135deg, rgba(243,182,198,.45), rgba(0,0,0,.04))"
    },
    {
      kicker: "Bundle & Save",
      title: "Outfits + Tech",
      desc: "Mix and match essentials. Add to cart fast and checkout when ready.",
      ctaText: "Shop All",
      category: "all",
      bg: "linear-gradient(135deg, rgba(255,255,255,.7), rgba(243,182,198,.18))"
    }
  ];

  const clothes = [
    { id: "c1", category: "clothes", name: "Classic Hoodie", brand: "UrbanWear", price: 399, emoji: "🧥", desc: "Soft fleece hoodie, everyday fit.", featured: true },
    { id: "c2", category: "clothes", name: "Slim Jeans", brand: "DenimCo", price: 449, emoji: "👖", desc: "Stretch denim, clean finish.", featured: true },
    { id: "c3", category: "clothes", name: "Graphic Tee", brand: "StreetPrint", price: 199, emoji: "👕", desc: "Heavy cotton tee with print.", featured: false },
    { id: "c4", category: "clothes", name: "Puffer Jacket", brand: "NorthLite", price: 799, emoji: "🧥", desc: "Warm, lightweight, wind-ready.", featured: false }
  ];

  const phones = [
    { id: "p1", category: "phones", name: "iPhone 7+", brand: "Apple", price: 2900, emoji: "📱", desc: "128GB", featured: false },
    { id: "p2", category: "phones", name: "iPhone X", brand: "Apple", price: 4000, emoji: "📱", desc: "256GB", featured: false },
    { id: "p3", category: "phones", name: "iPhone XR", brand: "Apple", price: 4500, emoji: "📱", desc: "64GB", featured: false },
    { id: "p4", category: "phones", name: "iPhone XS Max", brand: "Apple", price: 4850, emoji: "📱", desc: "64GB", featured: false },
    { id: "p5", category: "phones", name: "iPhone 11", brand: "Apple", price: 5500, emoji: "📱", desc: "64GB", featured: true },
    { id: "p6", category: "phones", name: "iPhone 11 Pro", brand: "Apple", price: 6800, emoji: "📱", desc: "64GB", featured: true },
    { id: "p7", category: "phones", name: "iPhone 11 Pro Max", brand: "Apple", price: 7800, emoji: "📱", desc: "64GB", featured: false },
    { id: "p8", category: "phones", name: "iPhone 12", brand: "Apple", price: 7000, emoji: "📱", desc: "64GB", featured: true },
    { id: "p9", category: "phones", name: "iPhone 12 Pro", brand: "Apple", price: 8500, emoji: "📱", desc: "128GB", featured: false },
    { id: "p10", category: "phones", name: "iPhone 12 Pro Max", brand: "Apple", price: 9500, emoji: "📱", desc: "128GB", featured: false },
    { id: "p11", category: "phones", name: "iPhone 13", brand: "Apple", price: 9000, emoji: "📱", desc: "128GB", featured: true },
    { id: "p12", category: "phones", name: "iPhone 13 Pro", brand: "Apple", price: 10000, emoji: "📱", desc: "128GB", featured: false },
    { id: "p13", category: "phones", name: "iPhone 13 Pro Max", brand: "Apple", price: 11500, emoji: "📱", desc: "128GB", featured: false },
    { id: "p14", category: "phones", name: "iPhone 14", brand: "Apple", price: 10500, emoji: "📱", desc: "128GB", featured: true },
    { id: "p15", category: "phones", name: "iPhone 14 Pro", brand: "Apple", price: 12500, emoji: "📱", desc: "128GB", featured: false },
    { id: "p16", category: "phones", name: "iPhone 14 Pro Max", brand: "Apple", price: 14500, emoji: "📱", desc: "128GB", featured: false },
    { id: "p17", category: "phones", name: "iPhone 15", brand: "Apple", price: 13500, emoji: "📱", desc: "128GB", featured: true },
    { id: "p18", category: "phones", name: "iPhone 15 Pro", brand: "Apple", price: 16000, emoji: "📱", desc: "128GB", featured: false },
    { id: "p19", category: "phones", name: "iPhone 15 Pro Max", brand: "Apple", price: 17500, emoji: "📱", desc: "256GB", featured: false },
    { id: "p20", category: "phones", name: "iPhone 16", brand: "Apple", price: 16500, emoji: "📱", desc: "128GB", featured: true },
    { id: "p21", category: "phones", name: "iPhone 16+", brand: "Apple", price: 18000, emoji: "📱", desc: "128GB", featured: false },
    { id: "p22", category: "phones", name: "iPhone 16 Pro", brand: "Apple", price: 20500, emoji: "📱", desc: "128GB", featured: false },
    { id: "p23", category: "phones", name: "iPhone 16 Pro Max", brand: "Apple", price: 23500, emoji: "📱", desc: "256GB", featured: false },
    { id: "p24", category: "phones", name: "iPhone 17", brand: "Apple", price: 16500, emoji: "📱", desc: "128GB", featured: true },
    { id: "p25", category: "phones", name: "iPhone 17 Pro", brand: "Apple", price: 21500, emoji: "📱", desc: "256GB", featured: false },
    { id: "p26", category: "phones", name: "iPhone 17 Pro Max", brand: "Apple", price: 26000, emoji: "📱", desc: "256GB", featured: false }
  ];

  const watches = [
    { id: "w1", category: "phones", name: "Apple Watch SE", brand: "Apple", price: 3500, emoji: "⌚", desc: "40mm", featured: true },
    { id: "w2", category: "phones", name: "Apple Watch SE", brand: "Apple", price: 3700, emoji: "⌚", desc: "44mm", featured: false },
    { id: "w3", category: "phones", name: "Apple Watch SE2", brand: "Apple", price: 4200, emoji: "⌚", desc: "40mm", featured: false },
    { id: "w4", category: "phones", name: "Apple Watch SE2", brand: "Apple", price: 4500, emoji: "⌚", desc: "44mm", featured: false },
    { id: "w5", category: "phones", name: "Apple Watch S23", brand: "Apple", price: 2700, emoji: "⌚", desc: "38mm", featured: false },
    { id: "w6", category: "phones", name: "Apple Watch S23", brand: "Apple", price: 3200, emoji: "⌚", desc: "42mm", featured: false },
    { id: "w7", category: "phones", name: "Apple Watch S4", brand: "Apple", price: 3500, emoji: "⌚", desc: "40mm", featured: false },
    { id: "w8", category: "phones", name: "Apple Watch S4", brand: "Apple", price: 3700, emoji: "⌚", desc: "44mm", featured: false },
    { id: "w9", category: "phones", name: "Apple Watch S5", brand: "Apple", price: 3700, emoji: "⌚", desc: "40mm", featured: false },
    { id: "w10", category: "phones", name: "Apple Watch S5", brand: "Apple", price: 4200, emoji: "⌚", desc: "44mm", featured: false },
    { id: "w11", category: "phones", name: "Apple Watch S6", brand: "Apple", price: 4200, emoji: "⌚", desc: "40mm", featured: false },
    { id: "w12", category: "phones", name: "Apple Watch S6", brand: "Apple", price: 4500, emoji: "⌚", desc: "44mm", featured: false },
    { id: "w13", category: "phones", name: "Apple Watch S7", brand: "Apple", price: 4700, emoji: "⌚", desc: "41mm", featured: false },
    { id: "w14", category: "phones", name: "Apple Watch S7", brand: "Apple", price: 5200, emoji: "⌚", desc: "45mm", featured: false },
    { id: "w15", category: "phones", name: "Apple Watch S8", brand: "Apple", price: 5500, emoji: "⌚", desc: "41mm", featured: true },
    { id: "w16", category: "phones", name: "Apple Watch S8", brand: "Apple", price: 5700, emoji: "⌚", desc: "45mm", featured: false },
    { id: "w17", category: "phones", name: "Apple Watch S8 Ultra", brand: "Apple", price: 9200, emoji: "⌚", desc: "49mm", featured: true },
    { id: "w18", category: "phones", name: "Apple Watch S9", brand: "Apple", price: 6200, emoji: "⌚", desc: "41mm", featured: true },
    { id: "w19", category: "phones", name: "Apple Watch S9", brand: "Apple", price: 6700, emoji: "⌚", desc: "45mm", featured: false },
    { id: "w20", category: "phones", name: "Apple Watch S9 Ultra", brand: "Apple", price: 11000, emoji: "⌚", desc: "49mm", featured: false },
    { id: "w21", category: "phones", name: "Apple Watch S10", brand: "Apple", price: 7200, emoji: "⌚", desc: "42mm", featured: true },
    { id: "w22", category: "phones", name: "Apple Watch S10", brand: "Apple", price: 7700, emoji: "⌚", desc: "46mm", featured: false }
  ];

  const products = [...clothes, ...phones, ...watches];

  window.BANNERS = banners;
  window.PRODUCTS = products;
})();
