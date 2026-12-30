import { NextResponse } from 'next/server';

// Simple per-instance sliding-window rate limiter (5 submissions / 15 min per IP)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipRequests = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);

  // Prevent unbounded memory growth on long-lived warm instances
  if (ipRequests.size > 500) {
    for (const [key, list] of ipRequests.entries()) {
      if (list.every((ts) => now - ts >= RATE_LIMIT_WINDOW_MS)) {
        ipRequests.delete(key);
      }
    }
  }
  return false;
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderBreaks(value = '') {
  return String(value).replace(/[\r\n]+/g, ' ').trim();
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const SERVICE_LABELS = {
  'customer-enquiry': 'Customer Enquiry Assistant',
  'lead-follow-up': 'Lead & Quote Follow-Up',
  'admin-documents': 'Admin & Document Assistant',
  'ai-training': 'AI Consultancy & Crash Course',
  'starter-package': 'Managed AI Starter Package',
  consultation: 'Not sure - need a consultation',
};

const ALLOWED_ORIGINS = new Set([
  'https://www.aiboffins.co.uk',
  'https://aiboffins.co.uk',
  'http://localhost:3000',
  'http://localhost:3042',
]);

export async function POST(request) {
  try {
    // Same-origin / allowed-origin check to block cross-site automated submissions
    const origin = request.headers.get('origin');
    const host = request.headers.get('host');
    if (origin) {
      const isAllowed =
        ALLOWED_ORIGINS.has(origin) ||
        (host && origin === `https://${host}`) ||
        (host && origin === `http://${host}`) ||
        origin.endsWith('.vercel.app');
      if (!isAllowed) {
        return NextResponse.json({ error: 'Forbidden origin.' }, { status: 403 });
      }
    }

    // Rate-limit by client IP
    const forwardedFor = request.headers.get('x-forwarded-for');
    const clientIp =
      (forwardedFor ? forwardedFor.split(',')[0].trim() : null) ||
      request.headers.get('x-real-ip') ||
      'unknown';

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          error:
            'Too many enquiries sent from this connection. Please wait a few minutes or call 01908 410917.',
        },
        {
          status: 429,
          headers: { 'Retry-After': '900' },
        }
      );
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
    }

    // Honeypot anti-bot check: silently succeed without dispatching email
    if (body?.website && String(body.website).trim().length > 0) {
      return NextResponse.json({ success: true });
    }

    const name = stripHeaderBreaks(body?.name || '').slice(0, 120);
    const email = stripHeaderBreaks(body?.email || '').slice(0, 160);
    const company = stripHeaderBreaks(body?.company || '').slice(0, 160);
    const phone = stripHeaderBreaks(body?.phone || '').slice(0, 40);
    const rawService = stripHeaderBreaks(body?.service || '').slice(0, 60);
    const message = String(body?.message || '').trim().slice(0, 4000);

    // Strict input validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, work email, and message are required.' },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const plunkApiKey = process.env.PLUNK_API_KEY;
    if (!plunkApiKey) {
      console.error('PLUNK_API_KEY environment variable is not defined.');
      return NextResponse.json(
        {
          error:
            'Our enquiry form is temporarily unavailable. Please email info@aiboffins.co.uk or call 01908 410917.',
        },
        { status: 503 }
      );
    }

    const serviceLabel = SERVICE_LABELS[rawService] || 'General Inquiry';

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeCompany = escapeHtml(company || 'Not provided');
    const safePhone = escapeHtml(phone || '');
    const safeService = escapeHtml(serviceLabel);
    const safeMessage = escapeHtml(message);

    // Branded dark-marine + tangerine + cyber-mint HTML email matching AI Boffins
    const htmlMessage = `
<div style="font-family: 'Space Grotesk', system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #04151e; padding: 36px 20px; color: #ffffff;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #06202d; border: 1px solid #165470;">
    
    <!-- Header -->
    <div style="background-color: #04151e; padding: 28px 32px; border-bottom: 3px solid #ff8449;">
      <p style="margin: 0 0 6px 0; font-family: monospace; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #2be39b;">
        AI BOFFINS // NEW LEAD TRANSMISSION
      </p>
      <h1 style="margin: 0; color: #ffffff; font-size: 24px; font-weight: 700; letter-spacing: -0.5px;">
        <span style="color: #2be39b;">A</span><span style="color: #ff8449;">I</span> boffins
      </h1>
    </div>

    <!-- Content Body -->
    <div style="padding: 32px;">
      <h2 style="margin-top: 0; margin-bottom: 20px; color: #ffffff; font-size: 16px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1px solid #165470; padding-bottom: 10px;">
        Contact Details
      </h2>

      <table style="width: 100%; border-collapse: collapse; margin-bottom: 28px;">
        <tr>
          <td style="padding: 10px 0; font-size: 13px; color: #c8dce5; width: 35%; font-weight: 600; border-bottom: 1px solid #0f445c;">Name</td>
          <td style="padding: 10px 0; font-size: 14px; color: #ffffff; border-bottom: 1px solid #0f445c; font-weight: 600;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; font-size: 13px; color: #c8dce5; border-bottom: 1px solid #0f445c; font-weight: 600;">Email</td>
          <td style="padding: 10px 0; font-size: 14px; border-bottom: 1px solid #0f445c;">
            <a href="mailto:${safeEmail}" style="color: #2be39b; text-decoration: none; font-weight: 600;">${safeEmail}</a>
          </td>
        </tr>
        <tr>
          <td style="padding: 10px 0; font-size: 13px; color: #c8dce5; border-bottom: 1px solid #0f445c; font-weight: 600;">Company</td>
          <td style="padding: 10px 0; font-size: 14px; color: #ffffff; border-bottom: 1px solid #0f445c;">${safeCompany}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; font-size: 13px; color: #c8dce5; border-bottom: 1px solid #0f445c; font-weight: 600;">Phone</td>
          <td style="padding: 10px 0; font-size: 14px; color: #ffffff; border-bottom: 1px solid #0f445c;">
            ${safePhone ? `<a href="tel:${safePhone}" style="color: #ffffff; text-decoration: none;">${safePhone}</a>` : '<span style="color: #6b8b9c; font-style: italic;">Not provided</span>'}
          </td>
        </tr>
        <tr>
          <td style="padding: 10px 0; font-size: 13px; color: #c8dce5; border-bottom: 1px solid #0f445c; font-weight: 600;">Service Interest</td>
          <td style="padding: 10px 0; font-size: 14px; color: #ff8449; font-weight: 700; border-bottom: 1px solid #0f445c;">
            ${safeService}
          </td>
        </tr>
      </table>

      <h2 style="margin-top: 0; margin-bottom: 14px; color: #ffffff; font-size: 16px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1px solid #165470; padding-bottom: 10px;">
        Team Challenges &amp; Enquiry
      </h2>
      <div style="background-color: #092e3f; padding: 20px; border-left: 3px solid #2be39b; line-height: 1.65; font-size: 14px; color: #e2f1f8; white-space: pre-wrap;">${safeMessage}</div>
    </div>

    <!-- Footer -->
    <div style="background-color: #04151e; padding: 20px 32px; text-align: center; font-size: 12px; color: #8fb0c2; border-top: 1px solid #165470;">
      <p style="margin: 0 0 6px 0; font-weight: 600; color: #ffffff;">AI Boffins · A Division of IT Boffins Ltd (Co. No. 12408554)</p>
      <p style="margin: 0;">Sent automatically from <a href="https://www.aiboffins.co.uk" style="color: #ff8449; text-decoration: none;">aiboffins.co.uk</a></p>
    </div>
  </div>
</div>
`;

    // Call verified Plunk REST API
    const response = await fetch('https://next-api.useplunk.com/v1/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${plunkApiKey}`,
      },
      body: JSON.stringify({
        to: 'info@aiboffins.co.uk',
        from: 'info@aiboffins.co.uk',
        subject: `New Contact Form Submission from ${name}`,
        body: htmlMessage,
        name: 'AI Boffins Contact Form',
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Plunk API error response:', response.status, errorText);
      return NextResponse.json(
        {
          error:
            'We could not deliver your enquiry just now. Please email info@aiboffins.co.uk or call 01908 410917.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error in inquiries route:', error);
    return NextResponse.json(
      {
        error:
          'Something went wrong sending your enquiry. Please email info@aiboffins.co.uk or call 01908 410917.',
      },
      { status: 500 }
    );
  }
}
