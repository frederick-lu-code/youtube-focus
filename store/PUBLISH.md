# Publish YouTube Focus

Chrome will not let this project upload the listing for you. You publish it from a Google account you control. The ZIP and listing assets are already prepared.

## 1. Create a developer account

1. Open [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole).
2. Sign in with the Google account that should own the listing.
3. Accept the developer agreement.
4. Pay the one-time **$5** registration fee.
5. Add a publisher display name and contact email.

New publisher accounts are limited to a small number of listed items until Google raises the limit.

## 2. Host the privacy policy

The dashboard needs a **public URL**, not a local file.

Easiest options:

- Push this repo to GitHub and use  
  `https://github.com/<your-username>/youtube-focus/blob/main/PRIVACY.md`
- Or publish `PRIVACY.md` as a Google Doc: File → Share → Publish to web, then paste that URL.

## 3. Reload and capture real screenshots (recommended)

1. Open `chrome://extensions`.
2. Enable Developer mode.
3. Click **Reload** on YouTube Focus.
4. Visit YouTube and capture 1280×800 (or 640×400) screenshots of:
   - homepage with only search
   - a search with the result cap
   - a watch page with no sidebar or comments
   - the toolbar popup

Replace the generated files in `store/` if you capture better shots.

## 4. Upload the package

Use the ZIP at:

`dist/youtube-focus.zip`

1. In the dashboard, click **New item**.
2. Upload `dist/youtube-focus.zip`.
3. Confirm `manifest.json` is at the ZIP root (it is).

If Chrome rejects the ZIP, bump `"version"` in `manifest.json`, rebuild the ZIP, and upload again. You cannot edit manifest metadata in the dashboard after upload.

## 5. Fill the listing

Copy from `store/LISTING.md`:

- Store listing name, summary, description, category
- Privacy purpose, permission justifications, remote-code answer
- Privacy policy URL from step 2
- Promo image `store/promo-small-440x280.png`
- At least one screenshot

## 6. Submit

1. Set distribution to **Public** and **Free**.
2. Click **Submit for review**.
3. Leave “publish automatically after review” checked unless you want to release it yourself.

Review often takes a few days. Google may ask for a clearer single-purpose statement or live test notes. If they do, point them at the homepage → search → watch flow and the toolbar popup.

## Updating later

1. Change code.
2. Increase `"version"` in `manifest.json` (for example `1.0.0` → `1.0.1`).
3. Rebuild the ZIP from the project root:

```bash
mkdir -p dist
rm -f dist/youtube-focus.zip
zip -r dist/youtube-focus.zip manifest.json src icons README.md PRIVACY.md -x "*.DS_Store"
```

4. Upload the new ZIP on the item’s Package tab and resubmit.
