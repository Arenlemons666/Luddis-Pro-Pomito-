# 💚Luddi's Pomito🐸

A cute forest-style pomodoro timer made for GitHub Pages, with a notes panel, a tasks panel, and a session tracker.

## Features

- Timer starts at `0:00`
- Left button adds minutes
- Middle button adds hours
- Right button starts or pauses the timer
- Double click the timer to reset back to `0:00`
- Soft click sound on button interactions
- Louder button click sound
- Louder completion beep when a session ends
- Animated timer text
- Session label under the timer
- Cute gradient background with soft grass details
- Cute notes panel
- Cute tasks panel
- Session tracker that resets the visible grid when full while keeping the total sessions saved

## Files

- `index.html`
- `styles.css`
- `script.js`
- `assets/tamagotchi.png`
- `assets/animated-leaf.png`
- `assets/animated-mushrooms.png`
- `assets/animated-sprig.png`

## Upload to GitHub

1. Create a new public repository.
2. Upload all files from this folder.
3. Make sure `index.html` stays in the root of the repository.
4. Go to **Settings > Pages**.
5. Under **Build and deployment**, choose:
   - **Source:** Deploy from a branch
   - **Branch:** `main`
   - **Folder:** `/root`
6. Save and wait for GitHub Pages to publish.

Your site URL will look like:

`https://yourusername.github.io/your-repository-name/`


## Latest update
- Added a heart reset button for the session tracker
- Added extra-session slots with a different color
- Added a collapsible controls panel
- Updated notes and task wording
- Increased button and completion-beep volume

- Made the controls bar more compact with a dropdown-style panel
- Added separate extra-session slots triggered only by the + button
- Unified tracker control sizing and moved the heart reset next to the counter

- Made the controls dropdown adaptive for desktop and phones without page/background cut issues
- Reserved space for extra sessions so adding them does not move the page

- Moved the controls bar and love note directly under the pomodoro so they stay visible without scrolling
- Changed the controls panel to an anchored dropdown so the bar remains visible while open

- Moved the controls bar and love note slightly down
- Hid the extra sessions panel until + is clicked, without shifting the page
- Added responsive/zoom-friendly layout rules for desktop, PC, tablets, and phones

- Extra sessions now appear as a dropdown bar only after extra sessions are added
- Improved phone and zoom responsiveness to prevent clipping and messy layout

- Added one more control note explaining that clicking the extra sessions bar hides the extra session slots

- Added an adaptive light/dark mode switch while keeping light mode unchanged as the default

- Dark mode timer text adjusted darker
- Added Darksi Mode label and frog reset-everything button
- Timer value now persists after reload
- Controls panel now mentions the frog reset and pomo reload behavior

- Moved Darksi Mode label above the switch
- Updated the controls panel wording and dark-mode timer color

- Optimized the Darksi Mode switch and frog reset button for phone and tablet screens
