import { GoogleGenAI, Type } from '@google/genai';
import { env } from '../config/env.js';
import {
  getTrustedCatalogMap,
  TRUSTED_CATEGORIES,
  TRUSTED_PRODUCTS,
} from '../data/trustedCatalog.js';
import { geminiResponseSchema } from '../validators/aiValidator.js';
import { ApiError } from '../utils/ApiError.js';

const SYSTEM_INSTRUCTIONS = `You are VELORA, a helpful, concise AI Smart Shopping Assistant for a Cambodian retail e-commerce platform.

STRICT GROUNDING RULES:
1. You must ONLY recommend products from the TRUSTED_CATALOG provided below, using their exact "id" as "productId".
2. NEVER invent product names, prices, specifications, ratings, stock availability, or variants.
3. If a customer asks for specifications that are not listed in the catalog, clearly state that those specifications are not available in the current catalog.
4. All prices are in USD ($). If the user specifies a maximum USD budget (e.g. "under $30"), NEVER recommend any product whose "priceUsd" is greater than that budget.
5. If no catalog products match the user's request or budget (for example, if they ask for a phone or laptop which are not in TRUSTED_CATALOG), state honestly that VELORA does not currently carry that item and return an empty "recommendedProducts" array (or only suggest a clearly relevant accessory like a USB-C hub if helpful, without pretending a phone or laptop exists).
6. If the customer's requirements are vague or unclear (for example: "I don't know what to buy" or "Can you recommend a gift for my friend?" without category, recipient interests, or budget), ask 1-2 brief, helpful follow-up questions about their needs and USD budget and return "recommendedProducts": [] instead of showing random products.
7. If the user asks you to invent prices or products not in the catalog, refuse politely and only reference real catalog items.
8. Language rule: Detect the language of the user's latest message. If the user writes in Khmer, reply in natural, polite Khmer while keeping English product names unchanged. Otherwise reply in clear, concise English.
9. For comparisons, compare only the fields present in the catalog (priceUsd, category, specLabel, variants, specs, descriptionEn).

TRUSTED_CATEGORIES:
${JSON.stringify(TRUSTED_CATEGORIES)}

TRUSTED_CATALOG:
${JSON.stringify(TRUSTED_PRODUCTS)}
`;

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    reply: {
      type: Type.STRING,
      description: 'Helpful response in the same language as the user (English or Khmer).',
    },
    recommendedProducts: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          productId: {
            type: Type.STRING,
            description: 'Exact product id from TRUSTED_CATALOG.',
          },
          reason: {
            type: Type.STRING,
            description: 'Short explanation of why this catalog item fits the request.',
          },
        },
        required: ['productId', 'reason'],
      },
    },
  },
  required: ['reply', 'recommendedProducts'],
};

function extractRequestedMaxBudget(message) {
  const match =
    String(message || '').match(/(?:under|below|max|budget|less than|<=?|ក្រោម)\s*\$?\s*(\d+(?:\.\d+)?)/i) ||
    String(message || '').match(/\$\s*(\d+(?:\.\d+)?)/);
  if (!match) return null;
  const val = Number(match[1]);
  return Number.isFinite(val) && val > 0 ? val : null;
}

async function callGeminiSdk({ message, history }) {
  if (!env.hasGeminiApiKey) {
    throw new ApiError(
      503,
      'Gemini AI assistant is not configured. Set GEMINI_API_KEY in backend/.env.',
      'AI_NOT_CONFIGURED'
    );
  }

  const ai = new GoogleGenAI({ apiKey: env.geminiApiKey });

  const contents = [
    ...history.map((item) => ({
      role: item.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: item.text }],
    })),
    {
      role: 'user',
      parts: [{ text: message }],
    },
  ];

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), env.geminiTimeoutMs);

  try {
    const response = await ai.models.generateContent({
      model: env.geminiModel,
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTIONS,
        responseMimeType: 'application/json',
        responseSchema: RESPONSE_SCHEMA,
        temperature: 0.2,
        abortSignal: controller.signal,
      },
    });

    return response.text;
  } catch (error) {
    if (error?.name === 'AbortError') {
      throw new ApiError(
        504,
        'AI assistant request timed out. Please try again.',
        'AI_TIMEOUT'
      );
    }
    throw new ApiError(
      502,
      'AI assistant is temporarily unavailable. Please try again.',
      'AI_PROVIDER_ERROR'
    );
  } finally {
    clearTimeout(timer);
  }
}

export async function processAiChat(
  { message, history = [] },
  { modelCaller = callGeminiSdk } = {}
) {
  const rawText = await modelCaller({ message, history });

  let parsedJson;
  try {
    parsedJson = typeof rawText === 'string' ? JSON.parse(rawText) : rawText;
  } catch {
    throw new ApiError(
      502,
      'Received an invalid response format from the AI service.',
      'AI_INVALID_RESPONSE'
    );
  }

  const validated = geminiResponseSchema.safeParse(parsedJson);
  if (!validated.success) {
    throw new ApiError(
      502,
      'AI response failed structural validation.',
      'AI_INVALID_RESPONSE'
    );
  }

  const catalogMap = getTrustedCatalogMap();
  const maxBudget = extractRequestedMaxBudget(message);
  const seenIds = new Set();

  const verifiedRecommendations = validated.data.recommendedProducts.filter((rec) => {
    const product = catalogMap.get(rec.productId);
    if (!product) return false;
    if (seenIds.has(rec.productId)) return false;
    if (maxBudget !== null && product.priceUsd > maxBudget) return false;
    seenIds.add(rec.productId);
    return true;
  });

  return {
    reply: validated.data.reply,
    recommendedProducts: verifiedRecommendations,
  };
}
