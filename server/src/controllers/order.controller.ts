import { Response } from 'express';
import prisma from '../config/db';
import { AuthRequest } from '../middleware/auth.middleware';

export const getOrders = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user.userId;
    const role = req.user.role;

    const where: any = {};
    if (role === 'FARMER') {
      where.farmerId = userId;
    } else if (role === 'BUYER') {
      where.buyerId = userId;
    }

    const orders = await prisma.order.findMany({
      where,
      include: {
        buyer: { select: { id: true, name: true, phone: true } },
        farmer: { select: { id: true, name: true, phone: true } },
        items: { include: { product: true } },
        shipment: true
      },
      orderBy: { orderDate: 'desc' }
    });

    res.status(200).json({ success: true, count: orders.length, data: orders });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createOrder = async (req: AuthRequest, res: Response) => {
  try {
    const buyerId = req.user.userId;
    const { farmerId, items, deliveryCharge } = req.body;

    if (!farmerId || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'farmerId and at least one order item are required' });
    }

    let totalAmount = 0;
    const itemsData = (items || []).map((item: any) => {
      const lineTotal = (item.quantity || 1) * (item.unitPrice || item.pricePerUnit || 30);
      totalAmount += lineTotal;
      return {
        productId: item.productId,
        quantity: parseFloat(item.quantity) || 1,
        unitPrice: parseFloat(item.unitPrice || item.pricePerUnit) || 30
      };
    });

    const finalDelivery = Number(deliveryCharge) || 500;
    const finalTotal = totalAmount + finalDelivery;

    const order = await prisma.order.create({
      data: {
        buyerId,
        farmerId,
        totalAmount: finalTotal,
        deliveryCharge: finalDelivery,
        status: 'CONFIRMED',
        items: {
          create: itemsData
        }
      },
      include: {
        items: true,
        shipment: true
      }
    });

    res.status(201).json({ success: true, message: 'Order placed successfully', data: order });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateOrderStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ success: false, message: 'Status is required' });
    }

    const existing = await prisma.order.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    const updated = await prisma.order.update({
      where: { id },
      data: { status }
    });

    res.status(200).json({ success: true, message: 'Order status updated', data: updated });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
