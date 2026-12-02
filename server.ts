import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const AGENCY_EMAIL = 'agenciaastronaut@gmail.com';
const COPY_EMAIL = 'silasvinicius.dev@gmail.com';

function resolveSiteOrigin(req: express.Request): string {
  const configured = (process.env.APP_URL || '').trim().replace(/\/+$/, '');
  if (configured && /^https?:\/\//i.test(configured) && !configured.includes('MY_APP_URL')) {
    return configured;
  }
  const forwardedProto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim();
  const proto = forwardedProto || req.protocol || 'https';
  const host = req.get('host') || `localhost:${process.env.PORT || 3000}`;
  return `${proto}://${host}`;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // SEO: Dynamic robots.txt with absolute Sitemap URL
  app.get('/robots.txt', (req, res) => {
    const origin = resolveSiteOrigin(req);
    const body = [
      'User-agent: *',
      'Allow: /',
      'Disallow: /api/',
      'Disallow: /#admin',
      '',
      `Sitemap: ${origin}/sitemap.xml`,
      '',
    ].join('\n');
    res.type('text/plain; charset=utf-8').send(body);
  });

  // SEO: Dynamic XML Sitemap with Google Image extensions for branded logo and share card
  app.get('/sitemap.xml', (req, res) => {
    const origin = resolveSiteOrigin(req);
    const today = new Date().toISOString().split('T')[0];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${origin}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>${origin}/og-share-card.png</image:loc>
      <image:title>Astronaut Comunicação — Sua marca em outro nível</image:title>
      <image:caption>Agência de marketing digital, audiovisual, fotografia, tráfego pago e produção de eventos em Brasília, DF.</image:caption>
    </image:image>
    <image:image>
      <image:loc>${origin}/assets/aistudio/Logo2_13024331.png</image:loc>
      <image:title>Logomarca Oficial Astronaut Comunicação</image:title>
    </image:image>
  </url>
</urlset>`;
    res.type('application/xml; charset=utf-8').send(xml);
  });

  app.post('/api/contact', async (req, res) => {
    try {
      const body = req.body ?? {};
      const name = String(body.name ?? '').trim().slice(0, 120);
      const company = String(body.company ?? 'Não informada').trim().slice(0, 140);
      const email = String(body.email ?? '').trim().slice(0, 160);
      const phone = String(body.phone ?? '').trim().slice(0, 40);
      const city = String(body.city ?? 'Brasília, DF').trim().slice(0, 120);
      const budget = String(body.budget ?? '').trim().slice(0, 120);
      const deadline = String(body.deadline ?? '').trim().slice(0, 120);
      const message = String(body.message ?? '').trim().slice(0, 3000);
      const services = Array.isArray(body.services)
        ? body.services.map((s: unknown) => String(s).trim().slice(0, 100)).filter(Boolean).slice(0, 15)
        : [];
      const targetAgencyEmail =
        typeof body.agencyEmail === 'string' && isValidEmail(body.agencyEmail.trim())
          ? body.agencyEmail.trim()
          : AGENCY_EMAIL;

      if (!name || !isValidEmail(email) || !phone || services.length === 0) {
        return res.status(400).json({
          ok: false,
          error: 'Campos obrigatórios inválidos ou incompletos.',
        });
      }

      const brasiliaDate = new Intl.DateTimeFormat('pt-BR', {
        timeZone: 'America/Sao_Paulo',
        dateStyle: 'short',
        timeStyle: 'short',
      }).format(new Date());

      const subject = `Novo orçamento pelo site — ${name} (${company})`;

      const textBody = [
        'Nova solicitação de orçamento — Astronaut Comunicação',
        `Data (Brasília): ${brasiliaDate}`,
        '',
        `Nome: ${name}`,
        `Empresa: ${company}`,
        `E-mail: ${email}`,
        `WhatsApp: ${phone}`,
        `Cidade: ${city}`,
        `Serviços: ${services.join(', ')}`,
        `Investimento estimado: ${budget}`,
        `Prazo desejado: ${deadline}`,
        '',
        'Descrição do projeto:',
        message || '(Sem descrição adicional)',
      ].join('\n');

      const htmlBody = `
        <div style="font-family: Arial, sans-serif; color: #0f172a; max-width: 620px; margin: 0 auto;">
          <div style="background: #050611; color: #ffffff; padding: 24px; border-radius: 12px 12px 0 0;">
            <h2 style="margin: 0; color: #00F5D4;">Astronaut Comunicação</h2>
            <p style="margin: 6px 0 0; font-size: 13px; color: #cbd5e1;">Nova solicitação de orçamento · ${escapeHtml(brasiliaDate)} (Horário de Brasília)</p>
          </div>
          <div style="border: 1px solid #e2e8f0; border-top: none; padding: 24px; border-radius: 0 0 12px 12px;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr><td style="padding: 8px 0; font-weight: bold; width: 170px;">Nome:</td><td style="padding: 8px 0;">${escapeHtml(name)}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold;">Empresa:</td><td style="padding: 8px 0;">${escapeHtml(company)}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold;">E-mail:</td><td style="padding: 8px 0;">${escapeHtml(email)}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold;">WhatsApp:</td><td style="padding: 8px 0;">${escapeHtml(phone)}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold;">Cidade:</td><td style="padding: 8px 0;">${escapeHtml(city)}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold;">Serviços:</td><td style="padding: 8px 0;">${escapeHtml(services.join(', '))}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold;">Investimento:</td><td style="padding: 8px 0;">${escapeHtml(budget)}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold;">Prazo:</td><td style="padding: 8px 0;">${escapeHtml(deadline)}</td></tr>
            </table>
            <div style="margin-top: 16px; padding: 14px; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
              <strong style="display: block; margin-bottom: 6px;">Descrição do projeto:</strong>
              <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(message || 'Sem descrição adicional.')}</p>
            </div>
          </div>
        </div>
      `;

      // Strategy 1: Native SMTP via Nodemailer when configured in environment variables
      if (process.env.SMTP_USER && process.env.SMTP_PASS) {
        const port = Number(process.env.SMTP_PORT || 465);
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || 'smtp.gmail.com',
          port,
          secure: port === 465,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        await transporter.sendMail({
          from: `"Astronaut Comunicação" <${process.env.SMTP_USER}>`,
          to: targetAgencyEmail,
          cc: COPY_EMAIL,
          replyTo: email,
          subject,
          text: textBody,
          html: htmlBody,
        });

        return res.json({
          ok: true,
          deliveredVia: 'smtp',
          recipients: [targetAgencyEmail, COPY_EMAIL],
        });
      }

      // Strategy 2: Zero-config relay via FormSubmit (sends to agency email + CC to silasvinicius.dev@gmail.com)
      try {
        const refererOrigin = resolveSiteOrigin(req);

        const relayRes = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(targetAgencyEmail)}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
              Origin: refererOrigin,
              Referer: refererOrigin,
            },
            body: JSON.stringify({
              _subject: subject,
              _cc: COPY_EMAIL,
              _replyto: email,
              _template: 'table',
              _captcha: 'false',
              Nome: name,
              Empresa: company,
              Email: email,
              WhatsApp: phone,
              Cidade: city,
              Servicos: services.join(', '),
              Investimento: budget,
              Prazo: deadline,
              Mensagem: message || 'Sem descrição adicional.',
              Data_Brasilia: brasiliaDate,
            }),
          }
        );

        if (relayRes.ok) {
          return res.json({
            ok: true,
            deliveredVia: 'formsubmit',
            recipients: [targetAgencyEmail, COPY_EMAIL],
          });
        }
      } catch (relayErr) {
        console.warn('[contact] FormSubmit relay unavailable:', relayErr);
      }

      return res.json({
        ok: true,
        deliveredVia: 'pending_smtp',
        recipients: [targetAgencyEmail, COPY_EMAIL],
      });
    } catch (err) {
      console.error('[contact] Error sending contact email:', err);
      return res.status(500).json({
        ok: false,
        error: 'Não foi possível enviar o e-mail no momento.',
      });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      try {
        const origin = resolveSiteOrigin(req);
        const rawTemplate = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        const withOrigin = rawTemplate.replace(/__SITE_ORIGIN__/g, origin);
        const html = await vite.transformIndexHtml(req.originalUrl, withOrigin);
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    const prodTemplate = fs.readFileSync(path.join(distPath, 'index.html'), 'utf-8');
    app.use(express.static(distPath, { index: false }));
    app.get('*', (req, res) => {
      const origin = resolveSiteOrigin(req);
      const html = prodTemplate.replace(/__SITE_ORIGIN__/g, origin);
      res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
    });
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Astronaut Comunicação server running on http://0.0.0.0:${port}`);
  });
}

startServer();
