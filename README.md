# QR Code Designer

Create fully customised QR codes in the browser. Paste any URL or text, tailor the colours and patterns, drop in a centre logo, then download the finished code as a PNG.

## Features
- Instant QR generation powered by [`qr-code-styling`](https://github.com/kozakdenys/qr-code-styling)
- Custom foreground/background colours and multiple dot styles
- Adjustable corner styles, margin, and error correction level
- Optional centre image upload with resizable footprint
- One-click PNG download of the current design
- Installable Progressive Web App with offline-ready experience

## Getting Started

1. Open `index.html` in your preferred browser.
2. Enter the URL or text you want to encode.
3. Tweak colours, patterns, margin, or error correction as needed.
4. (Optional) Upload a logo or image for the centre and adjust its size.
5. Click **Generate** to refresh the code (or rely on live updates), then **Download** to save it.

> Tip: High error correction (level `H`) reserves more redundancy, which is helpful when overlaying bigger images.

## Development Notes
- Styles are found in `style.css`; update the palette or layout there.
- Behaviour lives in `app.js`, which manages form state and QR rendering.
- The QR library is loaded via CDN. If you need offline use, download the script locally and update the `<script>` tag in `index.html`.
- Service worker registration happens in `app.js`. Cache configuration is located in `service-worker.js`.

## Progressive Web App
- The manifest (`manifest.webmanifest`) defines icons and theme colours for install banners.
- Static assets are precached; after the first visit the app shell works offline.
- To install, open the site over HTTPS in a supporting browser (Chrome, Edge, Safari) and use the “Install app” or “Add to Home Screen” option.

## License
This project is provided as-is. Adapt it freely for your own needs.

Created by [Raj Maharjan (dubbyding)](https://www.linkedin.com/in/rajmaharjan-dev/) · [GitHub](https://github.com/dubbyding).
