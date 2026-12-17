// If this is empty, the RSVP and wishes forms show an error instead of losing responses.
// To use another Google Sheet, paste the Apps Script Web App URL here
// (Deploy > Manage deployments > Web app URL), or set VITE_GOOGLE_APPS_SCRIPT_URL
// in .env / Vercel environment variables. See google-apps-script/SETUP.md.
const FALLBACK_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbyExC3LgUnUDanADMCWuwBvx2a2-iMMTbGVlA3LT__U3EobzyjEGozvxjqQ9K5G69XXzg/exec';

export const GOOGLE_SCRIPT_URL: string =
  import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL || FALLBACK_SCRIPT_URL;

// Apps Script does not send CORS headers on POST, so the response is opaque and we can only detect network errors.
export const submitToSheet = async (sheet: 'RSVP' | 'WISH', fields: Record<string, string>) => {
  if (!GOOGLE_SCRIPT_URL) {
    throw new Error('Google Sheet is not connected: set the Apps Script URL in src/utils/sheets.ts');
  }

  const payload = new FormData();
  payload.append('sheet', sheet);
  Object.entries(fields).forEach(([key, value]) => payload.append(key, value));

  await fetch(GOOGLE_SCRIPT_URL, { method: 'POST', mode: 'no-cors', body: payload });
};
