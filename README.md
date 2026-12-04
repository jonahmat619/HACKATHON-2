# Favorite Sites

A single-page bookmark site with a dark navy background, teal accents, and a responsive grid of 4–6 cards. Each card shows a site icon and name. Hovering over a card or focusing it with the keyboard plays a short, silent light-sweep animation. Clicking, tapping, or pressing Enter on the card opens the destination in the same tab.

## Files and responsibilities

| File | Student | Responsibility |
| --- | --- | --- |
| `index.html` | HTML | Page structure, links, icons, and labels |
| `styles.css` | CSS | Layout, card styles, focus styles, and animation |
| `script.js` | JavaScript | Track hover and keyboard focus and toggle the preview state |

Keep all three files in the same folder. Have `index.html` load `styles.css` as a stylesheet and `script.js` as a deferred script. Use the exact names below, including spelling and capitalization. Each ID appears once. Classes can be reused.

## Required HTML elements

The **Parent** column says where each element goes. A dash means no ID or class is required.

| Parent | Element | ID | Class | Contents or attributes |
| --- | --- | --- | --- | --- |
| `body` | `header` | `site-header` | — | Page header |
| `#site-header` | `h1` | `site-title` | — | Favorite Sites |
| `body` | `main` | `main-content` | — | Main page content |
| `#main-content` | `section` | `favorites-section` | — | Set `aria-labelledby` to `favorites-heading` |
| `#favorites-section` | `h2` | `favorites-heading` | — | Your shortcuts |
| `#favorites-section` | `ul` | `favorites-grid` | `favorites-grid` | List of destination cards |
| `#favorites-grid` | `li` | — | `favorite-item` | One list item per destination |
| `.favorite-item` | `a` | See table below | `favorite-card` | Use the destination URL as `href` |
| `.favorite-card` | `span` | — | `favorite-preview` | Decorative animation layer. Set `aria-hidden` to `true`. |
| `.favorite-card` | `span` | — | `favorite-icon` | Site icon or initials. Set `aria-hidden` to `true`. |
| `.favorite-card` | `span` | — | `favorite-name` | Visible site name and accessible link name |

Inside each card link, place the preview, icon, and name in that order as direct children. The whole card is one focusable link.

## Starter destinations

| Visible name | Link ID | Destination | Icon fallback |
| --- | --- | --- | --- |
| DoorDash | `favorite-doordash` | https://www.doordash.com/ | DD |
| YouTube | `favorite-youtube` | https://www.youtube.com/ | YT |
| Google Maps | `favorite-google-maps` | https://maps.google.com/ | GM |
| Spotify | `favorite-spotify` | https://open.spotify.com/ | SP |

To add a fifth or sixth site, repeat the same card structure and give the link a unique ID beginning with `favorite-`. JavaScript should find cards by their shared class so it also works on added cards.

## Shared preview rules

| Name or event | What the files must agree on |
| --- | --- |
| `.favorite-card` | JavaScript selects all cards with this class. |
| `is-previewing` | JavaScript adds this class to the card link while a mouse pointer is over it or it has keyboard-visible focus. Remove the class when neither is true. Start with the class absent in HTML. |
| `pointerenter` and `pointerleave` | Track mouse hover on each card. A touch tap goes straight to the destination. |
| `focus` and `blur` | Update preview state when a card gains or loses focus. Use `:focus-visible` to identify keyboard-visible focus. Keep the preview active if mouse hover or keyboard-visible focus still applies. |
| `.favorite-card.is-previewing .favorite-preview` | CSS uses this selector to play one short light sweep per activation. Keep the icon and site name visible and the card size stable. |
| `.favorite-card:focus-visible` | CSS shows a clear keyboard focus outline. |
| `prefers-reduced-motion` | CSS uses a static highlight in place of the moving sweep when reduced motion is enabled. |

Use native link navigation so the links work even if JavaScript fails to load. Let the grid wrap on smaller screens. The preview uses CSS and needs no video files.

## Prompts for each student

Paste this entire README into your AI tool, then add the prompt for your assigned file.

### HTML student

> Generate only `index.html`. Follow this README exactly. Use the required elements, nesting, IDs, classes, attributes, and four starter destinations. Use the icon fallbacks if logo files are unavailable. Link `styles.css` and load `script.js` as a deferred script. Leave the initial preview state inactive.

### CSS student

> Generate only `styles.css`. Assume the HTML follows this README exactly. Build the dark navy and teal layout, responsive card grid, keyboard focus outline, and short preview animation. Use the selectors and state class specified here. Keep labels readable and honor reduced motion.

### JavaScript student

> Generate only `script.js`. Assume the HTML follows this README exactly. Select all cards by their shared class. Track mouse hover and keyboard-visible focus independently for each card. Add or remove `is-previewing` on the link according to the shared rules. Preserve native link navigation and support all cards without hard-coding their IDs.

## Test the files together

- Open `index.html` and check that all four cards show their icons and names.
- Hover over each card, then use Tab to move through the cards. Check that previews work and keyboard focus is visible.
- Move the mouse off a card that still has keyboard-visible focus. Its preview state should stay active until focus leaves.
- Click a card, press Enter on a focused card, and try tapping on a touch device. Each action should open the correct destination.
- Narrow the window and enable reduced motion. Check that the cards wrap without horizontal scrolling and the preview becomes a static highlight.
