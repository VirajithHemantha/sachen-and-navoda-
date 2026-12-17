# Connect RSVP & Wishes to Google Sheets

Spreadsheet: https://docs.google.com/spreadsheets/d/1AJFDt7-BnjDC-BvRsuJ36OadiRp8ifbalt0p_ewVKJM/edit

1. Open the spreadsheet and go to **Extensions > Apps Script**.
2. Delete everything in `Code.gs` and paste the full contents of `google-apps-script/code.gs`. Click **Save**.
3. In the function dropdown pick `setup` and click **Run**. Approve the permissions
   (Advanced > Go to project > Allow). This creates the `RSVP` and `WISH` tabs with headers.
4. Click **Deploy > New deployment**, choose type **Web app**, then set:
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy** and copy the **Web app URL** (ends in `/exec`).
6. Paste that URL into `FALLBACK_SCRIPT_URL` in `src/utils/sheets.ts`, commit and push.
   (Or set `VITE_GOOGLE_APPS_SCRIPT_URL` in `.env` locally and in Vercel > Settings > Environment Variables.)
7. Check it works: open the web app URL in the browser. It should show `{"ok":true,"message":"Wedding form endpoint is running."}`.
   Then send a test RSVP and a test wish from the website and look for them in the sheet.

Sheet columns:
- **RSVP**: Timestamp, Full Name, Guests, Dietary Notes
- **WISH**: Timestamp, Name, Message

If you change `code.gs` later: **Deploy > Manage deployments > Edit (pencil) > Version: New version > Deploy**.
This keeps the same URL.
