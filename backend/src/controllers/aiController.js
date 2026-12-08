import { processAiChat } from '../services/aiChatService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const postAiChat = asyncHandler(async (req, res) => {
  const { message, history } = req.validated.body;
  const result = await processAiChat({ message, history });

  return res.status(200).json({
    success: true,
    reply: result.reply,
    recommendedProducts: result.recommendedProducts,
  });
});
