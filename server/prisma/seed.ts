import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // Clean DB in dependency order
  await prisma.notification.deleteMany();
  await prisma.shipment.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.buyerRequirement.deleteMany();
  await prisma.farmerBuyerMatch.deleteMany();
  await prisma.product.deleteMany();
  await prisma.buyerProfile.deleteMany();
  await prisma.farmerProfile.deleteMany();
  await prisma.user.deleteMany();

  // Create Users
  const password = await bcrypt.hash('password123', 10);
  const demoPassword = await bcrypt.hash('kisan@2026', 10);
  
  const ramesh = await prisma.user.create({
    data: {
      name: 'Ramesh Singh',
      email: 'ramesh@farmer.com',
      phone: '9876543210',
      password,
      state: 'Madhya Pradesh',
      district: 'Sehore',
      role: 'FARMER',
      farmerProfile: {
        create: {
          farmName: 'Ramesh Farms',
          farmSize: 12.5,
          mainCrops: 'Wheat, Soybean'
        }
      }
    }
  });

  const suresh = await prisma.user.create({
    data: {
      name: 'Suresh Patil',
      email: 'suresh@farmer.com',
      phone: '9876543211',
      password,
      state: 'Maharashtra',
      district: 'Nashik',
      role: 'FARMER',
      farmerProfile: {
        create: {
          farmName: 'Patil Orchards',
          farmSize: 8.0,
          mainCrops: 'Onions, Grapes'
        }
      }
    }
  });

  const freshMart = await prisma.user.create({
    data: {
      name: 'FreshMart Retailers',
      email: 'buyer@freshmart.com',
      phone: '9876543222',
      password,
      state: 'Maharashtra',
      district: 'Mumbai',
      role: 'BUYER',
      buyerProfile: {
        create: {
          companyName: 'FreshMart Retailers Pvt Ltd',
          buyerType: 'Retailer',
          preferredCommodities: 'Vegetables, Fruits'
        }
      }
    }
  });

  // Create Products
  await prisma.product.createMany({
    data: [
      {
        farmerId: ramesh.id,
        name: 'Premium Sharbati Wheat',
        category: 'Grains',
        variety: 'Sharbati',
        quantity: 50,
        unit: 'Quintal',
        expectedPrice: 2800,
        harvestDate: new Date('2026-09-15'),
        availableDate: new Date('2026-10-01'),
        qualityGrade: 'Grade A',
        isOrganic: true,
        state: 'Madhya Pradesh',
        district: 'Sehore',
        description: 'High quality premium sharbati wheat directly from farm.',
        imageUrl: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&q=80'
      },
      {
        farmerId: suresh.id,
        name: 'Red Onions',
        category: 'Vegetables',
        variety: 'Nashik Red',
        quantity: 120,
        unit: 'Quintal',
        expectedPrice: 1800,
        harvestDate: new Date('2026-09-20'),
        availableDate: new Date('2026-10-05'),
        qualityGrade: 'Grade B',
        isOrganic: false,
        state: 'Maharashtra',
        district: 'Nashik',
        description: 'Fresh Nashik red onions.',
        imageUrl: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400&q=80'
      }
    ]
  });

  await prisma.user.create({
    data: {
      name: 'Ramesh Sonawane',
      email: 'ramesh.sonawane@agrifarm.in',
      phone: '9822481940',
      password: demoPassword,
      state: 'Maharashtra',
      district: 'Nashik',
      role: 'FARMER',
      farmerProfile: {
        create: {
          farmName: 'Sonawane Farms',
          farmSize: 22.5,
          mainCrops: 'Tomatoes, Onions, Wheat'
        }
      }
    }
  });

  await prisma.user.create({
    data: {
      name: 'Reliance Retail Fresh',
      email: 'procure.lead@relianceretail.com',
      phone: '9811055421',
      password: demoPassword,
      state: 'Maharashtra',
      district: 'Mumbai',
      role: 'BUYER',
      buyerProfile: {
        create: {
          companyName: 'Reliance Retail Fresh Logistics Ltd',
          buyerType: 'Retailer',
          preferredCommodities: 'Tomatoes, Onions, Wheat, Rice'
        }
      }
    }
  });

  await prisma.user.create({
    data: {
      name: 'Platform Ops Admin',
      email: 'admin@agrichain.ai',
      phone: '9800000001',
      password: demoPassword,
      state: 'Delhi',
      district: 'New Delhi',
      role: 'ADMIN'
    }
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
