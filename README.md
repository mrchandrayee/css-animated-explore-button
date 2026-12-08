# CSS Animated Explore Button

A complete runnable recreation of the supplied 12.7-second tutorial.

## Video details reproduced
- Tutorial headline: “STOP SCROLLING… THIS BUTTON ANIMATION IS PURE CSS”.
- Glossy blue/cyan rounded button with 3D tilt, layered depth and soft shadow.
- Explore and Discover text states.
- Arrow icon appears with the Discover state.
- Thin white edge highlight and moving light reflection.
- HTML and CSS source panels are visible in the video.
- The code panel shows CSS variables `--sky-100` through `--sky-500`, `border-radius: 18px`, `transform: rotate(353deg) skewX(4deg)` and a vertical gradient on `.wrap`.

## Interactions
- Hover or keyboard-focus the button to animate Explore into Discover.
- Arrow icon slides into view with the alternate label.
- Highlight glides around the button edge and a glossy reflection sweeps across.
- Click toggles the label on touch screens.
- Press state compresses the button.
- Accessible focus outline and reduced-motion support.

## Run locally
No dependencies or build step required:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project structure
```text
css-animated-explore-button/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity
The video’s HTML and CSS panels are partially readable. The visible markup structure and CSS variables/transforms were followed where legible; the rest of the animation styles were reconstructed to reproduce the shown effect. This is a runnable implementation, not a verbatim copy of every original source line.
