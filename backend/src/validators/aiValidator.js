import { z } from 'zod';

export const aiChatBodySchema = z.object({
  message: z
    .string({ required_error: 'Message is required.' })
    .trim()
    .min(1, 'Message cannot be empty.')
    .max(1000, 'Message must be 1000 characters or fewer.'),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        text: z.string().trim().min(1).max(1500),
      })
    )
    .max(12, 'Conversation history is limited to 12 messages.')
    .default([]),
});

export const geminiResponseSchema = z.object({
  reply: z.string().trim().min(1),
  recommendedProducts: z
    .array(
      z.object({
        productId: z.string().trim().min(1),
        reason: z.string().trim().min(1).max(400),
      })
    )
    .max(6)
    .default([]),
});
