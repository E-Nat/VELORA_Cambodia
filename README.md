# VELORA — AI-Powered E-Commerce Platform

**Shop Smarter. Live Better.**

VELORA is an AI-powered e-commerce platform designed to improve the online shopping experience through intelligent product recommendations, natural-language shopping assistance, and product discovery.

## About VELORA

VELORA brings multiple shopping categories together in one platform while helping customers make better purchasing decisions using AI.

## Main Features

### 1. E-Commerce Platform
- Product browsing and discovery
- Five product categories
- Product details and variants
- Search, filtering, and sorting
- Shopping cart and demo checkout
- Order confirmation

### 2. Gemini AI Shopping Assistant
- Real conversational AI powered by Google Gemini
- Natural-language product search
- Budget-based product recommendations
- Product comparison
- English and Khmer language support
- Recommendations grounded in the VELORA product catalog

### 3. User Experience
- Responsive website interface
- Light and dark themes
- English and Khmer localization
- Modern minimalist design

## Product Categories

1. Electronics & Gadgets
2. Fashion
3. Beauty & Personal Care
4. Home & Living
5. Sports & Lifestyle

## Technology Stack

### Frontend
- React
- Vite
- JavaScript
- Tailwind CSS v4
- React Router
- Framer Motion
- Lucide React
- i18next

### Backend
- Node.js
- Express.js
- JavaScript ES Modules
- Google Gemini API
- Zod

### AI Integration
- Google Gemini
- Official `@google/genai` SDK
- Catalog-grounded product recommendations

## Project Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd JOMNEY_WEBSITE
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Configure the backend

```bash
cd backend
npm install
```

Create a `backend/.env` file based on `backend/.env.example`.

Configure your Gemini API key:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash
PORT=4000
```

Never commit your actual `.env` file or API key.

### 4. Start the backend

```bash
cd backend
npm run dev
```

### 5. Start the frontend

Open another terminal:

```bash
npm run dev
```

Open the local Vite URL displayed in your terminal.

## AI API Endpoint

**POST** `/api/ai/chat`

The endpoint accepts a shopping message and conversation history, then returns an AI-generated response and verified product recommendations.

## Current Project Status

VELORA is currently a development and presentation MVP.

Some features use demonstration data, including the product catalog, checkout, payment choices, and order information. Real payment processing, production authentication, and database-backed inventory are future development work.

The Gemini integration requires a valid API key and a running backend.

## Future Improvements

- PostgreSQL database integration
- Prisma ORM
- User authentication and profiles
- Real payment gateway integration
- Live inventory management
- Order management
- More advanced AI shopping capabilities

---

**VELORA — Shop Smarter. Live Better.**
