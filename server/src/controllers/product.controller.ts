import { Request, Response } from 'express';
import prisma from '../config/db';
import { AuthRequest } from '../middleware/auth.middleware';

export const getProducts = async (req: Request, res: Response) => {
  try {
    const { category, state, search } = req.query;

    const whereClause: any = {};
    if (category) {
      whereClause.category = String(category);
    }
    if (state) {
      whereClause.state = String(state);
    }
    if (search) {
      whereClause.OR = [
        { name: { contains: String(search), mode: 'insensitive' } },
        { variety: { contains: String(search), mode: 'insensitive' } },
        { district: { contains: String(search), mode: 'insensitive' } }
      ];
    }

    const products = await prisma.product.findMany({
      where: whereClause,
      include: {
        farmer: {
          select: {
            id: true,
            name: true,
            phone: true,
            state: true,
            district: true,
            farmerProfile: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.status(200).json({ success: true, count: products.length, data: products });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getProductById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        farmer: {
          select: {
            id: true,
            name: true,
            phone: true,
            state: true,
            district: true,
            farmerProfile: true
          }
        }
      }
    });

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.status(200).json({ success: true, data: product });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createProduct = async (req: AuthRequest, res: Response) => {
  try {
    const farmerId = req.user.userId;
    const {
      name,
      category,
      variety,
      quantity,
      unit,
      expectedPrice,
      harvestDate,
      availableDate,
      qualityGrade,
      isOrganic,
      state,
      district,
      description,
      imageUrl
    } = req.body;

    const product = await prisma.product.create({
      data: {
        farmerId,
        name,
        category: category || 'Vegetables',
        variety: variety || null,
        quantity: parseFloat(quantity) || 100,
        unit: unit || 'Kg',
        expectedPrice: parseFloat(expectedPrice) || 30,
        harvestDate: harvestDate ? new Date(harvestDate) : new Date(),
        availableDate: availableDate ? new Date(availableDate) : new Date(),
        qualityGrade: qualityGrade || 'Grade A',
        isOrganic: Boolean(isOrganic),
        state: state || 'Maharashtra',
        district: district || 'Nashik',
        description: description || null,
        imageUrl: imageUrl || null
      }
    });

    res.status(201).json({ success: true, message: 'Product created successfully', data: product });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteProduct = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    if (product.farmerId !== userId && req.user.role !== 'ADMIN') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this product' });
    }

    await prisma.product.delete({ where: { id } });
    res.status(200).json({ success: true, message: 'Product deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
