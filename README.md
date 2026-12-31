# TaskPilot Telegram Mini App — Frontend Phase 2

This is the frontend-only demo for `@TaskPilot_Earning_Bot`.

## Included
- Responsive Telegram Mini App interface
- Telegram WebApp SDK initialization
- Home dashboard and demo tap-to-earn
- Demo energy recharge
- Demo tasks and reward claims
- Referral link preview and share action
- Demo wallet and activity

## Run locally
1. Install Node.js on a computer, or use a browser-based development environment.
2. In this folder run:
   ```bash
   npm install
   npm run dev
   ```
3. Open the local URL shown by Vite.

## Deploy preview
Build with:
```bash
npm run build
```
The generated site is in `dist/`. Deploy it to a static host such as Vercel.

## Important security note
This is a frontend demo only. The coin balance, tap count, task claims and energy are client-side and can be changed by a user. Do not use these values for real rewards or withdrawals.

Before production:
- Validate Telegram `initData` on the backend using the bot token (never expose the token in frontend code).
- Store balances and transactions in the database.
- Apply server-side rate limits and anti-abuse checks.
- Verify task completion server-side.
- Implement referral attribution and withdrawal approval server-side.
