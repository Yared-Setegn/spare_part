/**
 * Order Validation Schemas
 */

import { z } from 'zod';

const productItemSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  quantity: z.number().int().min(1, 'Quantity must be at least 1'),
  price: z.number().positive('Price must be positive'),
  image: z.string().optional()
});

export const createOrderSchema = z.object({
  body: z.object({
    customerName: z.string()
      .min(1, 'Customer name is required')
      .trim(),
    email: z.string()
      .email('Please provide a valid email')
      .toLowerCase()
      .trim(),
    address: z.string()
      .min(1, 'Shipping address is required')
      .trim(),
    products: z.array(productItemSchema)
      .min(1, 'At least one product is required')
  })
});

export const updateOrderSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid order ID')
  }),
  body: z.object({
    status: z.enum(['Pending', 'Shipped', 'Completed', 'Cancelled'], {
      errorMap: () => ({ message: 'Status must be one of: Pending, Shipped, Completed, Cancelled' })
    })
  })
});

export const getOrderSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid order ID')
  })
});


