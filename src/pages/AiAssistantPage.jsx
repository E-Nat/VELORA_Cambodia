import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  AlertCircle,
  Check,
  Loader2,
  RotateCcw,
  Send,
  ShoppingBag,
  Sparkles,
  Trash2,
} from 'lucide-react';
import Container from '../components/common/Container';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import { getAllProducts } from '../services/productService';
import { sendAiChatMessage } from '../services/apiClient';
import { useCart } from '../hooks/useCart';
import { formatUsd } from '../utils/formatCurrency';

const SUGGESTED_PROMPTS_EN = [
  'I have a $50 budget. What can I buy?',
  'I want skincare products for my daily routine.',
  'What is the best product for someone who exercises?',
  'Compare two products in Fashion.',
  "I don't know what to buy. Can you help me?",
];

const SUGGESTED_PROMPTS_KM = [
  'ខ្ញុំមានថវិកា $50។ តើខ្ញុំអាចទិញអ្វីបានខ្លះ?',
  'ខ្ញុំចង់បានផលិតផលថែរក្សាស្បែកប្រចាំថ្ងៃ។',
  'តើផលិតផលណាល្អបំផុតសម្រាប់អ្នកហាត់ប្រាណ?',
  'ប្រៀបធៀបផលិតផលពីរក្នុងប្រភេទម៉ូដសម្លៀកបំពាក់។',
  'ខ្ញុំមិនដឹងថាគួរទិញអ្វីទេ។ តើអ្នកអាចជួយខ្ញុំបានទេ?',
];

export default function AiAssistantPage() {
  const { t, i18n } = useTranslation();
  const { addItem } = useCart();
  const isKm = i18n.language === 'km';

  const catalogById = useMemo(
    () => new Map(getAllProducts().map((p) => [p.id, p])),
    []
  );

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [lastFailedPrompt, setLastFailedPrompt] = useState('');
  const [addedId, setAddedId] = useState(null);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, loading]);

  const sendMessage = async (textToSend) => {
    const trimmed = String(textToSend || '').trim();
    if (!trimmed || loading) return;

    const historyPayload = messages.slice(-10).map((m) => ({
      role: m.role,
      text: m.text,
    }));

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      recommendedProducts: [],
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
    setErrorMsg('');
    setLastFailedPrompt('');
    setLoading(true);

    try {
      const response = await sendAiChatMessage({
        message: trimmed,
        history: historyPayload,
      });

      const assistantMsg = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        text: response.reply,
        recommendedProducts: Array.isArray(response.recommendedProducts)
          ? response.recommendedProducts
          : [],
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setErrorMsg(err?.message || t('assistantPage.errorFallback'));
      setLastFailedPrompt(trimmed);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
    const el = e.target;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  };

  const handleClear = () => {
    setMessages([]);
    setErrorMsg('');
    setLastFailedPrompt('');
  };

  const handleAdd = (product) => {
    addItem(product, 1);
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr));
    }, 1400);
  };

  const suggestions = isKm ? SUGGESTED_PROMPTS_KM : SUGGESTED_PROMPTS_EN;

  return (
    <section className="bg-surface py-5 transition-colors duration-200 sm:py-8 lg:py-10">
      <Container>
        <div className="mx-auto max-w-4xl">
          {/* Compact Page Header */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge tone="silver">{t('assistantPage.demoBadge')}</Badge>
            {messages.length > 0 && (
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted underline underline-offset-4 hover:text-ink cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('assistantPage.clearChat')}</span>
              </button>
            )}
          </div>

          <div className="mt-3">
            <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {t('assistantPage.title')}
            </h1>
            <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-ink-muted sm:text-sm">
              {t('assistantPage.subtitle')}
            </p>
          </div>

          {/* Responsive Chat Container (uses dvh for mobile keyboard safety) */}
          <div className="mt-5 flex min-h-[60dvh] max-h-[75dvh] flex-col overflow-hidden rounded-2xl border border-line bg-surface-secondary sm:rounded-3xl">
            {/* Messages Feed */}
            <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:space-y-5 sm:p-6">
              {/* Welcome Bubble */}
              <div className="flex items-start gap-2.5 sm:gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-btn-primary text-btn-primary-ink">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="max-w-[88%] break-words rounded-2xl rounded-tl-xs border border-line bg-surface-card px-4 py-3 text-sm leading-relaxed text-ink sm:max-w-[80%]">
                  {t('assistantPage.welcomeMessage')}
                </div>
              </div>

              {/* Conversation History */}
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`flex items-start gap-2.5 sm:gap-3 ${
                        isUser ? 'flex-row-reverse' : ''
                      } max-w-[90%] sm:max-w-[80%]`}
                    >
                      {!isUser && (
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-btn-primary text-btn-primary-ink">
                          <Sparkles className="h-4 w-4" aria-hidden="true" />
                        </span>
                      )}
                      <div
                        className={`min-w-0 break-words rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                          isUser
                            ? 'rounded-tr-xs bg-btn-primary text-btn-primary-ink'
                            : 'rounded-tl-xs border border-line bg-surface-card text-ink'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>

                    {/* Trusted Catalog Cards for Verified AI Product IDs */}
                    {!isUser && msg.recommendedProducts?.length > 0 && (
                      <div className="mt-3 grid w-full grid-cols-1 gap-3 pl-0 sm:grid-cols-2 sm:pl-11">
                        {msg.recommendedProducts.map((rec) => {
                          const product = catalogById.get(rec.productId);
                          if (!product) return null;
                          const prodName = isKm ? product.nameKm : product.nameEn;
                          const isAdded = addedId === product.id;

                          return (
                            <div
                              key={product.id}
                              className="flex flex-col justify-between rounded-2xl border border-line bg-surface-card p-3.5"
                            >
                              <div className="flex gap-3">
                                <Link
                                  to={`/products/${product.slug}`}
                                  className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-surface-secondary sm:h-18 sm:w-18"
                                >
                                  <img
                                    src={product.image}
                                    alt={prodName}
                                    className="h-full w-full object-cover"
                                  />
                                </Link>
                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                                    {t(`categories.items.${product.category}.name`)}
                                  </p>
                                  <Link to={`/products/${product.slug}`}>
                                    <h3 className="line-clamp-1 text-sm font-semibold text-ink hover:text-ink-muted">
                                      {prodName}
                                    </h3>
                                  </Link>
                                  <p className="mt-0.5 text-sm font-semibold text-ink">
                                    {formatUsd(product.priceUsd)}
                                  </p>
                                  <p className="mt-0.5 line-clamp-1 text-[11px] text-ink-muted">
                                    {product.specLabel}
                                  </p>
                                </div>
                              </div>

                              <p className="mt-2.5 break-words text-xs leading-relaxed text-ink-muted">
                                {rec.reason}
                              </p>

                              <div className="mt-3 flex items-center gap-2 border-t border-line pt-3">
                                <Link
                                  to={`/products/${product.slug}`}
                                  className="flex-1 rounded-full border border-line bg-surface-secondary py-2 text-center text-xs font-semibold text-ink transition-colors hover:border-ink/40"
                                >
                                  {t('assistantPage.viewProduct')}
                                </Link>
                                <button
                                  type="button"
                                  onClick={() => handleAdd(product)}
                                  className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full py-2 text-xs font-semibold transition-colors cursor-pointer ${
                                    isAdded
                                      ? 'border border-ink bg-surface-secondary text-ink'
                                      : 'bg-btn-primary text-btn-primary-ink hover:bg-btn-primary-hover'
                                  }`}
                                >
                                  {isAdded ? (
                                    <>
                                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                      <span>{t('assistantPage.added')}</span>
                                    </>
                                  ) : (
                                    <>
                                      <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                                      <span>{t('assistantPage.addToCart')}</span>
                                    </>
                                  )}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Loading Indicator */}
              {loading && (
                <div className="flex items-start gap-2.5 sm:gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-btn-primary text-btn-primary-ink">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="inline-flex items-center gap-2 rounded-2xl rounded-tl-xs border border-line bg-surface-card px-4 py-3 text-xs font-medium text-ink-muted">
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>{t('assistantPage.thinking')}</span>
                  </div>
                </div>
              )}

              {/* Error & Retry State */}
              {errorMsg && (
                <div className="flex flex-col gap-3 rounded-2xl border border-red-400/40 bg-surface-card p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-2.5 text-xs break-words text-ink">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                  {lastFailedPrompt && (
                    <Button
                      onClick={() => sendMessage(lastFailedPrompt)}
                      variant="outline"
                      size="sm"
                      className="shrink-0"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      {t('assistantPage.retry')}
                    </Button>
                  )}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Prompts (horizontal scroll on mobile, wrap neatly on tablet/desktop) */}
            <div className="border-t border-line bg-surface-card/60 px-4 py-2.5 sm:px-6 sm:py-3">
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                {t('assistantPage.suggestedLabel')}
              </p>
              <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
                {suggestions.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={loading}
                    onClick={() => sendMessage(prompt)}
                    className="shrink-0 rounded-full border border-line bg-surface-card px-3 py-1.5 text-xs font-medium text-ink whitespace-nowrap transition-colors hover:border-ink disabled:opacity-50 cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Input Form (Enter to send, Shift+Enter for newline) */}
            <form
              onSubmit={handleSubmit}
              className="flex items-end gap-2 border-t border-line bg-surface-card p-3 sm:gap-2.5 sm:px-6 sm:py-4"
            >
              <textarea
                ref={textareaRef}
                rows={1}
                value={input}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder={t('assistantPage.inputPlaceholder')}
                aria-label={t('assistantPage.inputPlaceholder')}
                maxLength={1000}
                disabled={loading}
                className="min-w-0 flex-1 resize-none rounded-2xl border border-line bg-surface-secondary px-4 py-2.5 text-sm leading-5 text-ink placeholder:text-silver focus:border-ink focus:bg-surface-card focus:outline-none disabled:opacity-60"
              />
              <Button
                type="submit"
                variant="primary"
                size="md"
                disabled={loading || !input.trim()}
                className="h-10 shrink-0 px-4 sm:px-5"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">{t('assistantPage.send')}</span>
              </Button>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
