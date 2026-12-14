import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  for (const [key, timestamps] of ipRequests.entries()) {
    const active = timestamps.filter((t) => t > windowStart);
    if (active.length === 0) {
      ipRequests.delete(key);
    } else {
      ipRequests.set(key, active);
    }
  }

  const history = ipRequests.get(ip) ?? [];
  if (history.length >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  history.push(now);
  ipRequests.set(ip, history);
  return false;
}

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim().length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function formatTelegramInquiry(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
  language: string;
}): string {
  const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
  const lines = [
    '📩 Новая заявка с сайта-портфолио',
    '',
    `👤 Имя: ${data.name}`,
    `📧 Email: ${data.email}`,
    `📌 Тема: ${data.subject}`,
    `🌐 Язык формы: ${data.language.toUpperCase()}`,
    `🕒 Время: ${timestamp}`,
    '',
    '💬 Сообщение:',
    data.message,
  ];

  const fullText = lines.join('\n');
  return fullText.length > 4000 ? `${fullText.slice(0, 3997)}...` : fullText;
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/contact', async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Invalid request payload.',
      });
      return;
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const language = body.language === 'ru' ? 'ru' : 'en';

    if (
      name.length < 2 ||
      name.length > 120 ||
      !EMAIL_PATTERN.test(email) ||
      email.length > 180 ||
      subject.length < 1 ||
      subject.length > 200 ||
      message.length < 15 ||
      message.length > 3000
    ) {
      res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Please check all required fields and length limits.',
      });
      return;
    }

    const stripQuotes = (val: string | undefined) =>
      (val ?? '').trim().replace(/^['"]|['"]$/g, '').trim();

    const botToken = stripQuotes(process.env.TELEGRAM_BOT_TOKEN);
    const chatId = stripQuotes(process.env.TELEGRAM_CHAT_ID);

    if (!botToken || !chatId) {
      res.status(503).json({
        ok: false,
        code: 'TELEGRAM_NOT_CONFIGURED',
        error: 'Telegram delivery is not configured on the server.',
      });
      return;
    }

    const botId = botToken.split(':')[0]?.trim();
    if ((botId && chatId === botId) || /^@.*bot$/i.test(chatId)) {
      console.warn(
        'Telegram configuration notice: TELEGRAM_CHAT_ID is set to a bot ID/username. Set TELEGRAM_CHAT_ID to your personal numeric Telegram user ID (e.g. via @userinfobot).'
      );
      res.status(503).json({
        ok: false,
        code: 'TELEGRAM_NOT_CONFIGURED',
        error: 'Telegram recipient chat ID cannot be a bot account.',
      });
      return;
    }

    const clientIp = getClientIp(req);
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        error: 'Too many requests. Please try again later.',
      });
      return;
    }

    const text = formatTelegramInquiry({
      name,
      email,
      subject,
      message,
      language,
    });

    try {
      const telegramResponse = await fetch(
        `https://api.telegram.org/bot${encodeURIComponent(botToken)}/sendMessage`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text,
            disable_web_page_preview: true,
          }),
          signal: AbortSignal.timeout(8000),
        }
      );

      const telegramData = (await telegramResponse.json().catch(() => null)) as {
        ok?: boolean;
        description?: string;
      } | null;

      if (!telegramResponse.ok || !telegramData?.ok) {
        const desc = telegramData?.description || 'Unknown Telegram API error';
        const lowerDesc = desc.toLowerCase();

        if (
          telegramResponse.status === 403 &&
          (lowerDesc.includes('bot') && lowerDesc.includes("can't send messages"))
        ) {
          console.warn(
            'Telegram configuration notice: TELEGRAM_CHAT_ID points to a bot instead of a personal user/group chat ID. Use your personal numeric ID from @userinfobot.'
          );
          res.status(503).json({
            ok: false,
            code: 'TELEGRAM_NOT_CONFIGURED',
            error: 'Telegram recipient chat ID cannot be a bot account.',
          });
          return;
        }

        if (
          telegramResponse.status === 400 &&
          lowerDesc.includes('chat not found')
        ) {
          console.warn(
            'Telegram configuration notice: Chat not found. Verify TELEGRAM_CHAT_ID and send /start to your bot first.'
          );
          res.status(503).json({
            ok: false,
            code: 'TELEGRAM_NOT_CONFIGURED',
            error: 'Telegram recipient chat was not found.',
          });
          return;
        }

        console.error('Telegram API delivery error:', telegramResponse.status, desc);
        res.status(502).json({
          ok: false,
          code: 'TELEGRAM_DELIVERY_FAILED',
          error: 'Failed to deliver inquiry to Telegram.',
        });
        return;
      }

      res.status(200).json({ ok: true });
    } catch (err) {
      console.error(
        'Telegram request failed:',
        err instanceof Error ? err.message : 'Unexpected error'
      );
      res.status(502).json({
        ok: false,
        code: 'TELEGRAM_DELIVERY_FAILED',
        error: 'Failed to reach Telegram API.',
      });
    }
  });

  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ ok: false, error: 'Not found' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
