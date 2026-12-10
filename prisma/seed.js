const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

// Aapka Mobile Data
const mobilesData = [
  { name: "iPhone 16 Pro", brand: "Apple", price: "Rs. 399,999", image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&auto=format&fit=crop&q=60", ram: "8GB", storage: "256GB" },
  { name: "Galaxy S26 Ultra", brand: "Samsung", price: "Rs. 349,999", image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&auto=format&fit=crop&q=60", ram: "12GB", storage: "256GB" },
  { name: "Xiaomi 15 Pro", brand: "Xiaomi", price: "Rs. 259,999", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&auto=format&fit=crop&q=60", ram: "12GB", storage: "256GB" }
];

// Aapka Phone Data
const phonesData = [
  { name: "Redmi A3", brand: "Xiaomi", price: 20000, ram: "3GB", storage: "64GB", os: "Android", colors: ["Black", "Blue", "Green"], rating: 4.2, image: "/xiaomi.jpg" },
  { name: "Infinix Smart 9", brand: "Infinix", price: 22000, ram: "4GB", storage: "64GB", os: "Android", colors: ["Black", "Silver", "Green"], rating: 4.3, image: "/smart9.jpg" },
  { name: "Samsung Galaxy A05", brand: "Samsung", price: 25000, ram: "4GB", storage: "64GB", os: "Android", colors: ["Black", "Silver"], rating: 4.3, image: "/a05.jpg" },
  { name: "Realme Note 60", brand: "Realme", price: 27000, ram: "4GB", storage: "64GB", os: "Android", colors: ["Black", "Blue"], rating: 4.4, image: "/note60.jpg" },
  { name: "Vivo Y03", brand: "Vivo", price: 30000, ram: "4GB", storage: "64GB", os: "Android", colors: ["Green", "Black"], rating: 4.3, image: "/vivoy3.jpg" },
  { name: "OPPO A3x", brand: "OPPO", price: 32000, ram: "4GB", storage: "64GB", os: "Android", colors: ["Purple", "Blue"], rating: 4.4, image: "/a3x.jpg" },
  { name: "Infinix Hot 50", brand: "Infinix", price: 35000, ram: "8GB", storage: "128GB", os: "Android", colors: ["Black", "Green"], rating: 4.5, image: "/hot50.jpg" },
  { name: "Redmi 13", brand: "Xiaomi", price: 38000, ram: "6GB", storage: "128GB", os: "Android", colors: ["Black", "Blue", "Silver"], rating: 4.5, image: "/redme13.jpg" },
  { name: "Samsung Galaxy A06", brand: "Samsung", price: 40000, ram: "4GB", storage: "128GB", os: "Android", colors: ["Black", "Gold"], rating: 4.4, image: "/a06.jpg" },
  { name: "Realme C75", brand: "Realme", price: 45000, ram: "8GB", storage: "128GB", os: "Android", colors: ["Black", "Gold"], rating: 4.5, image: "/c75.jpg" },
  { name: "Vivo Y28", brand: "Vivo", price: 48000, ram: "8GB", storage: "128GB", os: "Android", colors: ["Green", "Orange"], rating: 4.5, image: "/y28.jpg" },
  { name: "OPPO A60", brand: "OPPO", price: 52000, ram: "8GB", storage: "128GB", os: "Android", colors: ["Blue", "Purple"], rating: 4.5, image: "/a60.jpg" },
  { name: "Samsung Galaxy A15", brand: "Samsung", price: 55000, ram: "8GB", storage: "128GB", os: "Android", colors: ["Blue", "Black"], rating: 4.6, image: "/a15.jpg" },
  { name: "Redmi Note 13", brand: "Xiaomi", price: 58000, ram: "8GB", storage: "256GB", os: "Android", colors: ["Black", "Blue"], rating: 4.6, image: "/note13.jpg" },
  { name: "OnePlus Nord CE 4 Lite", brand: "OnePlus", price: 65000, ram: "8GB", storage: "256GB", os: "Android", colors: ["Silver", "Blue"], rating: 4.6, image: "/ce4.jpg" },
  { name: "Vivo V30e", brand: "Vivo", price: 70000, ram: "8GB", storage: "256GB", os: "Android", colors: ["Blue", "Brown"], rating: 4.6, image: "/v30e.jpg" },
  { name: "OPPO Reno 12", brand: "OPPO", price: 85000, ram: "12GB", storage: "256GB", os: "Android", colors: ["Silver", "Brown"], rating: 4.7, image: "/reno12.jpg" },
  { name: "Samsung Galaxy A55", brand: "Samsung", price: 90000, ram: "8GB", storage: "256GB", os: "Android", colors: ["Blue", "Black"], rating: 4.7, image: "/a55.jpg" },
  { name: "Xiaomi 14T", brand: "Xiaomi", price: 110000, ram: "12GB", storage: "256GB", os: "Android", colors: ["Blue", "Black"], rating: 4.7, image: "/14t.jpg" },
  { name: "OnePlus 12R", brand: "OnePlus", price: 125000, ram: "16GB", storage: "256GB", os: "Android", colors: ["Blue", "Black"], rating: 4.8, image: "/12r.jpg" },
  { name: "Vivo V40", brand: "Vivo", price: 135000, ram: "12GB", storage: "256GB", os: "Android", colors: ["Purple", "Silver"], rating: 4.8, image: "/v40.jpg" },
  { name: "OPPO Reno 13 Pro", brand: "OPPO", price: 155000, ram: "12GB", storage: "512GB", os: "Android", colors: ["Purple", "Black"], rating: 4.8, image: "/reno13pro.jpg" },
  { name: "iPhone 13", brand: "Apple", price: 175000, ram: "4GB", storage: "128GB", os: "iOS", colors: ["Black", "Blue", "Pink"], rating: 4.8, image: "/iphone13.jpg" },
  { name: "Samsung Galaxy S24 FE", brand: "Samsung", price: 200000, ram: "8GB", storage: "256GB", os: "Android", colors: ["Blue", "Black", "Green"], rating: 4.9, image: "/s24.jpg" }
];

async function main() {
  console.log("Seeding shuru ho rahi hai...")

  // 1. Admin Account
 // 1. Admin Account
const hashedPassword = await bcrypt.hash('admin123', 10)

await prisma.user.upsert({
  where: { email: 'admin@mobilehub.com' },
  update: { 
    password: hashedPassword, // Ye line add ki taake purana kharab password naye se replace ho jaye
    role: 'ADMIN'
  },
  create: {
    email: 'admin@mobilehub.com',
    name: 'Super Admin',
    password: hashedPassword, // YAHAN SIRF HASHED PASSWORD AAYEGA (Capital P nahi)
    role: 'ADMIN',
  },
})
  console.log("✅ Admin account ready")

  // Check karein ke pehle se data hai ya nahi (Dubara run karne par duplicate na bane)
  const existingProducts = await prisma.product.count()
  if (existingProducts > 0) {
    console.log("⚠️ Products pehle se database mein hain. Dobara add nahi kar rahe.")
    return
  }

  // 2. Mobiles Data Seed Karein
  for (const m of mobilesData) {
    // String se "Rs. " aur "," hata kar number banayein (e.g. "Rs. 399,999" -> 399999)
    const numericPrice = parseFloat(m.price.replace(/[^0-9.]/g, ''))
    
    await prisma.product.create({
      data: {
        name: m.name,
        brand: m.brand,
        description: "Premium Mobile",
        images: [m.image],
        variants: {
          create: [
            {
              ram: m.ram,
              storage: m.storage,
              color: "Standard",
              price: numericPrice,
              stock: 10
            }
          ]
        }
      }
    })
  }
  console.log("✅ Mobiles data add ho gaya")

  // 3. Phones Data Seed Karein
  for (const p of phonesData) {
    // Har phone ke multiple colors ke liye alag variants banayenge
    const variantsData = p.colors.map(color => ({
      ram: p.ram,
      storage: p.storage,
      color: color,
      price: p.price,
      stock: 10 // Default 10 stock
    }))

    await prisma.product.create({
      data: {
        name: p.name,
        brand: p.brand,
        description: `OS: ${p.os} | Rating: ${p.rating} Stars`,
        images: [p.image],
        variants: {
          create: variantsData
        }
      }
    })
  }
  console.log("✅ Phones data add ho gaya")
  console.log("🎉 Saara data successfully add ho gaya hai!")
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })