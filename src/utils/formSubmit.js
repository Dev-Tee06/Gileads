/**
 * Form validation and multi-channel submission helper:
 * 1. Sends form payload to configured Email endpoint (VITE_EMAIL_ENDPOINT)
 * 2. Saves form payload to configured Google Sheet Web App (VITE_GOOGLE_SHEET_URL)
 * 3. Generates a pre-filled WhatsApp URL (VITE_WHATSAPP_NUMBER)
 */

import { BRAND } from '../data/siteData';

export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

export function validatePhone(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function buildWhatsAppUrl(summaryTitle, fields) {
  const rawNumber = import.meta.env.VITE_WHATSAPP_NUMBER || BRAND.contact.whatsapp.value;
  const cleanNumber = rawNumber.replace(/\D/g, '');
  const lines = [
    `*${summaryTitle} — Gileads Cleaning Services*`,
    ...Object.entries(fields)
      .filter(([, val]) => val !== undefined && val !== null && String(val).trim() !== '')
      .map(([key, val]) => `${key}: ${val}`),
  ];
  const text = encodeURIComponent(lines.join('\n'));
  if (cleanNumber) {
    return `https://wa.me/${cleanNumber}?text=${text}`;
  }
  return `https://wa.me/?text=${text}`;
}

export async function submitToChannels({ formType, data }) {
  const emailEndpoint = import.meta.env.VITE_EMAIL_ENDPOINT;
  const sheetEndpoint = import.meta.env.VITE_GOOGLE_SHEET_URL;

  const payload = {
    formType,
    submittedAt: new Date().toISOString(),
    ...data,
  };

  const results = {
    emailSent: false,
    sheetSaved: false,
    whatsappUrl: buildWhatsAppUrl(formType, data),
    missingIntegrations: [],
  };

  if (emailEndpoint) {
    try {
      const res = await fetch(emailEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      results.emailSent = res.ok;
    } catch {
      results.emailSent = false;
    }
  } else {
    results.missingIntegrations.push('VITE_EMAIL_ENDPOINT');
  }

  if (sheetEndpoint) {
    try {
      const res = await fetch(sheetEndpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      });
      results.sheetSaved = res.type === 'opaque' || res.ok;
    } catch {
      results.sheetSaved = false;
    }
  } else {
    results.missingIntegrations.push('VITE_GOOGLE_SHEET_URL');
  }

  if (!import.meta.env.VITE_WHATSAPP_NUMBER && !BRAND.contact.whatsapp.value) {
    results.missingIntegrations.push('VITE_WHATSAPP_NUMBER');
  }

  return results;
}
