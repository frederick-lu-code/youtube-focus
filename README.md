# YouTube Focus

YouTube Focus is a dependency-free Chrome extension that turns YouTube into a
search-only video tool. It removes recommendation feeds, blocks endless
browsing routes, limits search results, and prevents autoplay from selecting
the next video.

## What it changes

- **Home:** keeps YouTube's search bar and removes the recommendation feed.
- **Search:** shows only standard video results, capped at 10 by default,
  and hides the filter chip bar (Shorts, Live, Recently uploaded, and so on).
- **Watch:** removes the related sidebar, recommendation shelves, playlist
  panels, end screens, Up Next/autoplay UI, and comments (comments can be
  turned back on in the popup).
- **Shorts:** converts a directly opened Short into a standard `/watch` page,
  avoiding the infinite Shorts viewer.
- **Other routes:** returns Explore, Trending, Subscriptions, History, channel,
  playlist, and other browsing pages to the focused Home screen.
- **Settings:** the toolbar popup lets the user pause focus mode, show
  comments, or choose a search limit from 1–50 videos.

## Install locally

1. Open `chrome://extensions` in Chrome.
2. Enable **Developer mode**.
3. Select **Load unpacked**.
4. Choose this `youtube-focus` directory.
5. Open YouTube or refresh an existing YouTube tab.

Click the **YouTube Focus** icon in Chrome's toolbar to open settings. From
there you can pause the extension, show comments, or change how many search
results appear. If the icon is missing, click the puzzle-piece Extensions
button, then pin YouTube Focus.

## Chrome Web Store

Packaging, listing copy, and the required store images are in `store/`.
The uploadable ZIP is `dist/youtube-focus.zip`. Follow
[store/PUBLISH.md](store/PUBLISH.md) to create a developer account and submit
the listing. The public privacy policy is at
https://frederick-lu-code.github.io/youtube-focus/.

## How it works

The Manifest V3 content script runs at `document_start`, with restrictive CSS
preventing recommendation feeds from flashing before YouTube finishes
rendering. The script classifies each route, watches YouTube's client-side
navigation events and dynamic DOM mutations, and reapplies filtering when
content changes. Preferences are stored in `chrome.storage.sync`, so open tabs
react immediately and settings can follow the user's Chrome profile.

The extension requests only the `storage` permission and access to
`https://www.youtube.com/*`. It does not collect or transmit user data.

## Verification checklist

- Home displays the masthead search field without a feed.
- Searches containing more than the configured limit show exactly that many
  standard videos and no Shorts, channels, playlists, ads, shelves, chip
  filters, or loader.
- Watch pages show the selected video without a right rail, playlist panel,
  Up Next overlay, clickable end-screen recommendations, or comments
  (unless comments are enabled in the popup).
- Direct `/shorts/{videoId}` URLs reopen as `/watch?v={videoId}`.
- Browse-only routes return to Home.
- Changing settings updates an already-open YouTube tab.
- Pausing the extension restores YouTube without requiring a reload.

## Maintenance

YouTube regularly changes its custom elements and A/B-tested layouts. If a new
recommendation surface appears, add its smallest stable container selector to
`src/content.css` or extend the route-aware filtering in `src/content.js`.
