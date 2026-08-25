# Chrome Web Store listing copy

Paste these values into the Developer Dashboard. Manifest description must stay at or under 132 characters.

## Store listing

**Name:** YouTube Focus

**Summary (132 characters max):**
Turns YouTube into a search-only experience by removing recommendations, Shorts feeds, and endless results.

**Category:** Productivity

**Language:** English

**Detailed description:**

YouTube Focus turns YouTube into a search-and-watch tool instead of an infinite feed.

The homepage keeps the search bar and hides recommended videos, Shorts, and other discovery surfaces. Search results are limited to a number you choose (10 by default). Watch pages keep the video you opened and hide related videos, Up Next, autoplay, and comments unless you turn comments back on.

Use it when you want to watch something specific without sliding into recommendations.

What it does
• Hides the YouTube homepage feed so only search remains
• Limits search results (1–50, default 10) and hides filter chips
• Removes sidebar suggestions, end screens, and autoplay on watch pages
• Hides comments by default
• Converts Shorts links into a normal watch page
• Sends browsing pages such as Explore, Trending, and Home shelves back to a search-only screen

Settings
Click the YouTube Focus icon in Chrome’s toolbar to:
• Pause or resume focus mode
• Show or hide comments
• Change how many search results appear

This extension is not affiliated with YouTube or Google.

**Single purpose:**
Help people watch specific YouTube videos without recommendation feeds, Shorts, or infinite search results.

## Privacy tab

**Privacy policy URL:**
https://frederick-lu-code.github.io/youtube-focus/

**User data:**
Check only “User activity” / settings if the form requires a category for stored preferences. Otherwise declare that the extension stores extension settings only and does not collect personally identifiable information.

Certify:
- I do not sell or transfer user data
- I do not use or transfer user data for purposes unrelated to the item’s single purpose
- I do not use or transfer user data to determine creditworthiness or for lending

**Permission justifications:**

- `storage`: Saves the user’s focus-mode toggle, search-result limit, and comments toggle with chrome.storage.sync.
- Host access to `https://www.youtube.com/*`: Injects the content script and CSS that hide recommendation surfaces and limit search results on YouTube.

## Distribution

- Visibility: Public
- Pricing: Free
- Regions: All regions, unless you prefer to start with a smaller set

## Images to upload

From this repo:

- Store icon: already inside the ZIP as `icons/icon128.png`
- Small promo tile: `store/promo-small-440x280.png` (required)
- Screenshots: `store/screenshot-home.png`, `store/screenshot-settings.png`, `store/screenshot-watch.png`

Prefer replacing the generated screenshots with real 1280×800 captures from Chrome after you load the unpacked extension. Real YouTube screenshots are stronger in review.
