# The Hub — design.md

## 1. Aim

The Hub should feel like a continuation of parkinson.ca: calm, warm, plain-spoken, with plenty of white space. Many people using it have tremor, low vision, fatigue or may zoom the browser, so clarity and large tap targets come before decoration.

## 2. Colour

| Colour | Hex | Where it is used |
|---|---|---|
| Deep blue | `#263B7F` | Header bar, headings, primary buttons, links, chosen (selected) buttons, the person's chat messages |
| Periwinkle | `#4F6ED4` | Keyboard focus outline on light backgrounds |
| Aqua | `#CCE9E4` | "What next" cards, highlights, small tags such as "Webcast", secondary buttons |
| Soft tints | pale blue, pale coral, pale aqua | Backgrounds for Learn (blue), Manage (coral), Connect (aqua); one colour per section wherever it appears |
| Light grey | `#F7F7F7` | Panels, replies from the Hub, the Daily log card, the panel behind the feed |
| Blush | `#F4B6AB` | A soft 3px line under white cards only (feed and action cards) |
| Coral (ochre) | `#E25744` | Small accents only: arrows and icons. Never for text (about 3.7:1 on white) |
| White | `#FFFFFF` | Page background, cards |
| Near-black | `#1B1818` | Body text (not pure black) |

Rules:

- One deep-blue primary button per view.
- Coral never carries meaning on its own.
- Tinted cards have no underline.
- No shadows or gradients anywhere.
- Deep blue on white is about 10:1 contrast, so it is safe for small text.
- The header matches parkinson.ca: deep blue, no red line.

## 3. Type

- Headings and buttons: Filson Pro bold (web licence to be confirmed for the Hub's domain). Body: Lato.
- Sentence case everywhere. No all-caps labels, including dates.
- Base text 18px; nothing smaller than 15px (supporting text 15 to 16px).
- Common sizes: page and section headings 24px, card titles 20 to 22px, buttons 18px, the date on an upcoming webcast 38px, tags and chips 16px.

## 4. Layout and panel sizes

### Page frame

- Content width up to 1280px (`min(90vw, 1280px)`), the same as parkinson.ca's content width. The header, Today and every other page use it, so the logo and page edges line up.
- Side padding 16px on phones, 24px on tablets, none inside the frame on desktop (the 90% rule already leaves a margin).
- Long-form pages (Profile, My Progress, Report, Journal, Daily log): text stays left-aligned with the logo and each block is capped at 720px so lines stay readable.

### Breakpoints

| Window width | Layout |
|---|---|
| Under 768px (phones) | Single column, content up to 512px wide, "Menu" button in the header |
| 768 to 1023px (tablets, small windows) | Same phone layout, content up to 672px wide |
| 1024 to 1279px (small laptops, zoomed browsers) | Page plus a chat side panel 320px wide, 32px gap, inline menu in the header |
| 1280px and wider | Page plus a chat side panel 384px wide, 32px gap |

### Chat side panel

- Sticky just under the header (16px gap), as tall as the window minus about 128px; the conversation scrolls inside it only when it is long, with the ask box fixed at the bottom.
- Holds only the conversation: the "what next" card, messages, the ask box. The recommendation card and the Learn/Manage/Connect options stay in the main column on Today.
- "Hide chat" button on every page except Today; the choice is remembered.
- Content column beside the panel is about 570px wide at 1024px and 770px at 1280px.

### Phones

- Today becomes a dashboard in this order: "what next" card, ask box, three section tiles, Daily log card, feed.
- Other pages show the same ask box at the top.
- Conversations open full height in a sheet (up to 672px wide, up to 88% of the window height, 16px top corners).

### Recommendations

- Keep the panel at 320px (1024 to 1279) and 384px (1280+). Under about 300px chat messages and the microphone feel cramped; over about 400px the page column gets too narrow for two-column cards. 384px keeps lines to roughly 40 characters, which reads well.
- Start the panel at 1024px, not 1280px. A 1920px screen at 150% browser zoom is only 1280px wide, and this audience zooms. Below 1024px use the phone layout rather than squeezing a panel in.
- Learn and Manage use two columns from 1024px. Beside the panel those columns are narrow between 1024 and 1279px (about 570px for the page). Test with real content; if cards feel cramped, show one column until 1280px or hide the panel by default on those two pages.
- Keep the 720px text cap on long-form pages and the 1280px frame. Wider text lines hurt readability for people with low vision.
- Test the panel at 125%, 150% and 200% browser zoom, and with the browser text size increased.

## 5. Components

| Component | Specification |
|---|---|
| Primary button | Deep blue, white text, 8px corners, at least 48px high (56px on recommendation cards); white with blue text on hover |
| Secondary button | White or aqua, blue outline, blue text; fills blue on hover |
| Selected / chosen button | Deep blue fill, white text, with `aria-pressed` for screen readers |
| Cards and panels | 10px corners, flat. White cards may have a 3px blush line; tinted cards none |
| Section tiles (phone) | Three in a row, 10px gap, about 84px tall, icon above the label, one pale tint each |
| Feed | Two equal columns (one on phones), 14 to 16px gap, photo at 16:10 with the title underneath in 20px bold blue. Four stories; the first two show, then "Show more" |
| Webcast tags | Small aqua tag ("Webcast", "Upcoming webcast"). Upcoming webcasts get a full-width aqua panel with date, Register and Add to calendar |
| Ask box | Heading "Ask The Hub", 1.5px deep-blue outline, 10px corners. Resting: one line plus a 48px microphone. Tapped: grows in place, a 72px round microphone ("Tap to speak"; coral and "Listening" while recording), Cancel and Send |
| Chat messages | Hub replies on light grey, the person's messages in deep blue, both 10px corners, up to 90% of the panel wide |
| Quick-reply chips | Outlined blue, 8px corners, at least 44px high, 16px text |
| Header | Deep blue bar, white two-line logo about 40px tall, 16px vertical padding, white 18px menu links at least 48px high, current page bold and underlined in white |
| Video pop-up | Up to 1100px wide (94% of the window on small screens), title, Close button, 16:9 player, "Watch on YouTube instead" link |

Spacing: 16px between stacked blocks, 12 to 16px inside cards, 32px between page and side panel.

## 6. Voice

- Plain, warm, short sentences; no slang or humour about symptoms.
- The chat is always "Ask The Hub".
- Buttons start with a verb ("Create your report", "Open my Daily log").
- No fundraising asks in the Hub for now.

## 7. Accessibility

- Tap targets at least 44px (48 to 56px for main actions), spaced for tremor.
- Visible keyboard focus on every control (periwinkle on light backgrounds, white on the deep blue header).
- Everything works with the keyboard only; the video pop-up and chat sheet trap focus and close with Esc.
- Layouts tested to hold at browser zoom; speech input appears only where the browser supports it (not iPhone Safari).
- Respect reduced-motion settings.

## 8. Accessibility checks

| # | Check | Test method | Pass criteria |
|---|---|---|---|
| 1 | Tremor debounce | Rapidly click a mutating button 5 times in 400ms. | Only 1 API call is dispatched; no double records created. |
| 2 | Pointer slip abort | Press down on a button, drag pointer outside, and release. | No action triggers; transaction aborts cleanly. |
| 3 | Keyboard only | Complete full user workflow without touching mouse/touchscreen. | Every control is reachable; visible 3px focus ring present. |
| 4 | 400% viewport zoom | Zoom browser to 400% at 1280px resolution. | Content reflows vertically; zero horizontal scrollbars. |
| 5 | No hover dependencies | Browse site with mouse hover disabled. | All navigation items, tooltips, and actions remain usable. |
| 6 | Contrast verification | Run automated contrast check (axe-core / Lighthouse). | Zero contrast errors; text exceeds 7:1 ratio. |
| 7 | Screen reader & switch | Navigate forms using Voice Control or Switch Access. | Every interactive element has an explicit accessible label. |

## 9. Decisions made

Deep blue `#263B7F` header with the white logo and no top strip or red line; chat as a side panel on desktop; one shared conversation across pages; feed without section headings and with person-chosen Parkinson's topics; tinted cards without underlines; Learn/Manage/Connect as direct tiles on phones and chat buttons on desktop.
