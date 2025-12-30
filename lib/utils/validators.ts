
// lib/utils/validators.ts
import { z } from 'zod';

export const propertySchema = z.object({
  name: z.string().min(5).max(200),
  description: z.string().min(20),
  price_harian: z.number().optional(),
  price_mingguan: z.number().optional(),
  price_bulanan: z.number().min(100000),
  price_tahunan: z.number().optional(),
  whatsapp_number: z.string().regex(/^[0-9+\s]+$/),
});

export const reviewSchema = z.object({
  rating: z.number().min(1).max(5),
  comment: z.string().min(10).max(1000),
  rental_period: z.enum(['harian', 'mingguan', 'bulanan', 'tahunan']),
});