# Event registration with QR check-in

## New setup
1. New Google Sheet > Extensions > Apps Script. Paste Code.gs.
2. Project Settings > Script Properties: add ADMIN_PIN (long). Time zone: Asia/Manila.
3. Run `setup` and allow access. Deploy > New deployment > Web app (Execute as Me, access Anyone).
4. Paste the /exec URL into config.js. Upload every file except Code.gs and README.md to GitHub, then import into Vercel.

## Updating
Replace Code.gs, then Deploy > Manage deployments > Edit > New version. In GitHub upload the new files but keep your config.js and brand.js.

## Before an event
- [ ] Admin > Staff: create one account per scanner
- [ ] Register on a phone and on a staff device (&kiosk=1)
- [ ] Scan a pass twice; try manual search; try a pass from another event
- [ ] Have 5 to 10 people register at once
- [ ] Run `backup` in Apps Script (or add a daily trigger)
- [ ] Charge scanner phones and have a printed attendance sheet ready (needs internet otherwise)
