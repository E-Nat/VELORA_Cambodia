import { Router } from 'express';
import { postAiChat } from '../controllers/aiController.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { aiChatBodySchema } from '../validators/aiValidator.js';

const router = Router();

router.post('/chat', validateRequest({ body: aiChatBodySchema }), postAiChat);

export default router;
