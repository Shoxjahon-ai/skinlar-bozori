import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import { Telegraf, Markup } from 'telegraf';
import dotenv from 'dotenv';
import { steamBot } from './src/services/steam-bot.ts';
import db from './src/services/db.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // --- Steam Bot Initialization ---
  steamBot.loginSteamBot().catch(err => {
    console.error('❌ Steam Bot startup error:', err);
  });

  // --- Telegram Bot Logic ---
  const token = process.env.TELEGRAM_BOT_TOKEN;
  let bot: Telegraf | null = null;

  if (token) {
    bot = new Telegraf(token);

    bot.command('start', (ctx) => {
      const { id, username, first_name } = ctx.from;
      
      // Register user in DB
      try {
        db.prepare(`
          INSERT INTO users (id, username, first_name) 
          VALUES (?, ?, ?) 
          ON CONFLICT(id) DO UPDATE SET 
            username = excluded.username, 
            first_name = excluded.first_name
        `).run(String(id), username || '', first_name);
      } catch (err) {
        console.error('❌ Failed to register user in DB:', err);
      }

      const appUrl = process.env.APP_URL || 'https://example.com';
      const isAdmin = String(ctx.from.id) === process.env.TELEGRAM_ADMIN_ID;

      const keyboard: any[][] = [
        [Markup.button.webApp('Marketni ochish 🚀', appUrl)]
      ];

      if (isAdmin) {
        keyboard.push([Markup.button.callback('🛡 Admin Panel', 'admin_menu')]);
      }

      ctx.reply(
        `Assalomu alaykum, ${ctx.from.first_name}! 👋\n\n"Skinlar Bozori" marketplace-botiga xush kelibsiz!\n\nBizda siz eng yaxshi CS2 skinlarini topishingiz va sotishingiz mumkin.`,
        Markup.inlineKeyboard(keyboard)
      );
    });

    // --- Admin Actions ---
    bot.action('admin_menu', (ctx) => {
      if (String(ctx.from.id) !== process.env.TELEGRAM_ADMIN_ID) return ctx.answerCbQuery('Harakat taqiqlangan!');
      
      ctx.editMessageText(
        '🛡 **ADMIN PANEL**\n\nBoshqaruv bo\'limiga xush kelibsiz. Kerakli bo\'limni tanlang:',
        {
          parse_mode: 'Markdown',
          ...Markup.inlineKeyboard([
            [Markup.button.callback('📦 Magazindagi skinlar', 'admin_skins'), Markup.button.callback('📊 Statistika', 'admin_stats')],
            [Markup.button.callback('🛒 Sotib olinganlar', 'admin_buys'), Markup.button.callback('💰 Sotilganlar', 'admin_sells')],
            [Markup.button.callback('📥 Yangi arizalar', 'admin_requests')],
            [Markup.button.callback('👤 Foydalanuvchilar', 'admin_users')],
            [Markup.button.callback('⬅️ Orqaga', 'back_to_start')]
          ])
        }
      );
    });

    bot.action('admin_stats', (ctx) => {
      if (String(ctx.from.id) !== process.env.TELEGRAM_ADMIN_ID) return;
      
      try {
        const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get() as any;
        const totalSales = db.prepare('SELECT SUM(price) as total FROM orders WHERE status = "completed"').get() as any;
        const pendingCount = db.prepare('SELECT COUNT(*) as count FROM orders WHERE status = "pending"').get() as any;

        ctx.reply(
          `📊 **Statistika**\n\n` +
          `👤 Foydalanuvchilar: ${userCount?.count || 0}\n` +
          `💰 Jami savdo: $${totalSales?.total || 0}\n` +
          `📥 Yangi arizalar: ${pendingCount?.count || 0}`,
          { parse_mode: 'Markdown' }
        );
      } catch (err) {
        ctx.reply('❌ Ma\'lumotlarni yuklashda xatolik yuz berdi.');
      }
    });

    bot.action('admin_users', (ctx) => {
      if (String(ctx.from.id) !== process.env.TELEGRAM_ADMIN_ID) return;
      
      try {
        const users = db.prepare('SELECT * FROM users LIMIT 10').all() as any[];
        if (users.length === 0) return ctx.reply('Foydalanuvchilar topilmadi.');
        
        let msg = '👤 **Oxirgi 10 foydalanuvchi:**\n\n';
        users.forEach(u => {
          msg += `• @${u.username || 'noma\'lum'} (${u.first_name})\n`;
        });
        ctx.reply(msg, { parse_mode: 'Markdown' });
      } catch (err) {
        ctx.reply('❌ Xatolik yuz berdi.');
      }
    });

    bot.action('admin_requests', (ctx) => {
      if (String(ctx.from.id) !== process.env.TELEGRAM_ADMIN_ID) return;
      
      try {
        const requests = db.prepare(`
          SELECT orders.*, users.username 
          FROM orders 
          JOIN users ON orders.user_id = users.id 
          WHERE orders.status = 'pending' 
          LIMIT 5
        `).all() as any[];
        
        if (requests.length === 0) return ctx.reply('Yangi arizalar mavjud emas.');
        
        let msg = '📥 **Yangi arizalar (top 5):**\n\n';
        requests.forEach(r => {
          msg += `🆔 #${r.id} | @${r.username}\n📦 Skin ID: ${r.skin_id}\n💰 Narx: $${r.price}\n\n`;
        });
        ctx.reply(msg, { parse_mode: 'Markdown' });
      } catch (err) {
        ctx.reply('❌ Xatolik yuz berdi.');
      }
    });

    bot.action('back_to_start', (ctx) => {
      const appUrl = process.env.APP_URL || 'https://example.com';
      const isAdmin = String(ctx.from.id) === process.env.TELEGRAM_ADMIN_ID;
      const keyboard: any[][] = [[Markup.button.webApp('Marketni ochish 🚀', appUrl)]];
      if (isAdmin) keyboard.push([Markup.button.callback('🛡 Admin Panel', 'admin_menu')]);

      ctx.editMessageText(
        `Assalomu alaykum, ${ctx.from.first_name}! 👋\n\n"Skinlar Bozori" marketplace-botiga xush kelibsiz!`,
        Markup.inlineKeyboard(keyboard)
      );
    });

    bot.launch().then(() => {
      console.log('✅ Telegram bot started successfully');
    }).catch(err => {
      console.error('❌ Failed to start Telegram bot:', err);
    });
  } else {
    console.warn('⚠️ TELEGRAM_BOT_TOKEN is missing. Bot features are disabled.');
  }

  // --- Express Middleware ---
  app.use(express.json());

  // API routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', botActive: !!token });
  });

  app.get('/api/inventory', async (req, res) => {
    try {
      const inventory = await steamBot.loadBotInventory();
      res.json(inventory);
    } catch (error: any) {
      console.error('❌ Error fetching inventory:', error.message);
      res.status(500).json({ error: 'Failed to fetch inventory', details: error.message });
    }
  });

  // --- Admin API Routes ---
  
  app.get('/api/admin/stats', (req, res) => {
    try {
      const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get() as any;
      const totalSales = db.prepare('SELECT SUM(price) as total FROM orders WHERE status = "completed"').get() as any;
      const activeRequests = db.prepare('SELECT COUNT(*) as count FROM orders WHERE status = "pending"').get() as any;
      
      res.json({
        users: userCount?.count || 0,
        totalSales: totalSales?.total || 0,
        activeRequests: activeRequests?.count || 0,
        historyCount: 0 // Placeholder
      });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/admin/users', (req, res) => {
    try {
      const users = db.prepare('SELECT * FROM users ORDER BY created_at DESC').all();
      res.json(users);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/admin/requests', (req, res) => {
    try {
      const requests = db.prepare(`
        SELECT orders.*, users.username, users.first_name 
        FROM orders 
        JOIN users ON orders.user_id = users.id 
        WHERE orders.status = 'pending' 
        ORDER BY orders.created_at DESC
      `).all();
      res.json(requests);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/admin/buys', (req, res) => {
    try {
      const buys = db.prepare(`
        SELECT orders.*, users.username 
        FROM orders 
        JOIN users ON orders.user_id = users.id 
        WHERE orders.status = 'completed' 
        ORDER BY orders.created_at DESC
      `).all();
      res.json(buys);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/admin/sells', (req, res) => {
    try {
      const sells = db.prepare(`
        SELECT sales.*, users.username 
        FROM sales 
        JOIN users ON sales.user_id = users.id 
        ORDER BY sales.created_at DESC
      `).all();
      res.json(sells);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Vite integration
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });

  // Graceful stop
  process.once('SIGINT', () => {
    bot?.stop('SIGINT');
    process.exit();
  });
  process.once('SIGTERM', () => {
    bot?.stop('SIGTERM');
    process.exit();
  });
}

startServer();
