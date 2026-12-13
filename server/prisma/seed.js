"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt_1 = __importDefault(require("bcrypt"));
const prisma = new client_1.PrismaClient();
async function main() {
    // Clean DB
    await prisma.product.deleteMany();
    await prisma.buyerProfile.deleteMany();
    await prisma.farmerProfile.deleteMany();
    await prisma.user.deleteMany();
    // Create Users
    const password = await bcrypt_1.default.hash('password123', 10);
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
