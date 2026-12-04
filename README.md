# Favorite Sites — shared front-page README

Build a single bookmark landing page with a dark navy background, teal accents, and a responsive grid of destination cards. Each card shows an icon and a site name. Hovering over a card or focusing it with the keyboard plays a short, silent preview animation within the card. Clicking it, tapping it, or pressing Enter on it opens the destination in the same tab.

## Files everyone agrees on

| File | Owner | Responsibility |
| --- | --- | --- |
| `index.html` | HTML student | Page structure, links, labels, and icon markup |
| `styles.css` | CSS student | Layout, card visuals, focus styles, and preview animation |
| `script.js` | JavaScript student | Hover and focus state for each card |

Keep the three files in the same folder. The HTML loads `styles.css` as a stylesheet and `script.js` as a deferred script. Use the exact spelling and casing below. Each ID appears once. Reuse the listed classes on every card.

## Required elements and nesting

| Parent | HTML element | ID | Class | Purpose |
| --- | --- | --- | --- | --- |
| Document body | `header` | `site-header` | — | Page header |
| `#site-header` | `h1` | `site-title` | — | Visible title, “Favorite Sites” |
| Document body | `main` | `main-content` | — | Main content |
| `#main-content` | `section` | `favorites-section` | — | Bookmark section with `aria-labelledby` set to `favorites-heading` |
| `#favorites-section` | `h2` | `favorites-heading` | — | Visible heading, “Your shortcuts” |
| `#favorites-section` | `ul` | `favorites-grid` | `favorites-grid` | Card grid |
| `#favorites-grid` | `li` | — | `favorite-item` | One list item per destination |
| `.favorite-item` | `a` | See destination table | `favorite-card` | Entire card is one link. Use the destination URL as its `href`. |
| `.favorite-card` | `span` | — | `favorite-preview` | Decorative animation layer. Set `aria-hidden` to `true`. |
| `.favorite-card` | `span` | — | `favorite-icon` | Decorative icon. Set `aria-hidden` to `true`. Use a simple symbol or initials if a logo asset is unavailable. |
| `.favorite-card` | `span` | — | `favorite-name` | Visible site name and accessible link name |

Inside each link, put the preview, icon, and name in that order as direct children. Keep each card to one focusable link. A dash in the table means the element has no required ID or class in that column.

## Destinations

The mockup starts with four links. Google Maps and Spotify are suggested additions alongside DoorDash and YouTube. To expand to five or six cards, repeat the same markup and give each new link a unique ID starting with `favorite-`.

| Visible name | Link ID | Link destination | Icon fallback |
| --- | --- | --- | --- |
| DoorDash | `favorite-doordash` | https://www.doordash.com/ | DD |
| YouTube | `favorite-youtube` | https://www.youtube.com/ | YT |
| Google Maps | `favorite-google-maps` | https://maps.google.com/ | GM |
| Spotify | `favorite-spotify` | https://open.spotify.com/ | SP |

## Preview and interaction contract

| Shared name or event | Required behavior |
| --- | --- |
| `.favorite-card` | JavaScript selects every card by this class. The card IDs identify individual links. |
| `is-previewing` | JavaScript adds this class to the anchor itself while a mouse pointer is over the card or while the link has keyboard-visible focus. It removes the class when neither condition applies. HTML starts with this class absent. |
| `pointerenter` and `pointerleave` | Track mouse hover per card. Touch taps proceed directly to the link. |
| `focus` and `blur` | Update the preview state when the link gains or loses focus. Use `:focus-visible` to identify keyboard-visible focus. If either hover or keyboard-visible focus remains, keep the preview active. |
| `.favorite-card.is-previewing .favorite-preview` | CSS uses this selector to start the preview. Use a single short light sweep that plays once per activation. The icon and label stay visible throughout. |
| `.favorite-card:focus-visible` | CSS shows a clear focus outline even when the preview is inactive or motion is reduced. |
| `prefers-reduced-motion` | CSS replaces the moving preview with a static highlight for visitors who prefer reduced motion. |

Use a CSS animation for the preview so the demo works without media assets. Keep the card size stable during preview playback. Let the grid wrap on smaller screens. Leave navigation to the browser’s native link behavior so it works even if JavaScript fails to load.

## Copy-and-paste prompts

Give your AI tool this entire README and append the prompt for your role.

**HTML student**

> Generate only index.html. Follow the README’s element hierarchy, exact names, link destinations, and file references. Use the four starter cards and the icon fallbacks. Keep the label visible inside each link and leave the initial preview state inactive.

**CSS student**

> Generate only styles.css. Assume the HTML exactly matches this README. Use the specified dark navy and teal visual style, responsive grid, focus outline, preview selector, and reduced-motion behavior. Keep the icon and site name readable throughout the animation.

**JavaScript student**

> Generate only script.js. Assume the HTML exactly matches this README. Bind the specified hover and focus events to all favorite cards. Toggle is-previewing on each card according to its own hover and keyboard-visible focus state. Preserve native link navigation and support additional cards with the same class.

## Check the files together

- Open `index.html` with all three files in the same folder. Confirm that all four cards show their icons and names.
- Hover over each card and tab through the links. Confirm that previews play and each focused link has a visible outline. Move the mouse off a card that still has keyboard-visible focus and confirm its preview state stays active.
- Click the cards and test Enter on a focused card. Confirm that each link opens the correct destination. On a touch device, confirm that one tap opens the link.
- Narrow the window and enable reduced motion. Confirm that the cards wrap without horizontal scrolling and the preview becomes a static highlight.
