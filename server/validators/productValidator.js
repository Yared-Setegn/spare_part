/**
 * Product Validation Schemas
 * Using Zod for validation
 */

import { z } from 'zod';

export const createProductSchema = z.object({
  body: z.object({
    name: z.string()
      .min(1, 'Product name is required')
      .max(100, 'Product name cannot exceed 100 characters')
      .trim(),
    price: z.number()
      .positive('Price must be positive')
      .or(z.string().transform((val) => {
        const num = parseFloat(val);
        if (isNaN(num) || num <= 0) {
          throw new Error('Price must be a positive number');
        }
        return num;
      })),
    category: z.string()
      .min(1, 'Category is required')
      .trim(),
    description: z.string()
      .max(500, 'Description cannot exceed 500 characters')
      .optional()
      .or(z.literal('')),
    stock: z.number()
      .int('Stock must be an integer')
      .min(0, 'Stock cannot be negative')
      .optional()
      .default(0)
  })
});

export const updateProductSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid product ID')
  }),
  body: z.object({
    name: z.string()
      .min(1, 'Product name is required')
      .max(100, 'Product name cannot exceed 100 characters')
      .trim()
      .optional(),
    price: z.number()
      .positive('Price must be positive')
      .or(z.string().transform((val) => {
        const num = parseFloat(val);
        if (isNaN(num) || num <= 0) {
          throw new Error('Price must be a positive number');
        }
        return num;
      }))
      .optional(),
    category: z.string()
      .min(1, 'Category is required')
      .trim()
      .optional(),
    description: z.string()
      .max(500, 'Description cannot exceed 500 characters')
      .optional(),
    stock: z.number()
      .int('Stock must be an integer')
      .min(0, 'Stock cannot be negative')
      .optional()
  }).refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update'
  })
});

export const getProductSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid product ID')
  })
});


