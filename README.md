# QR Code Generator Chrome Extension

A sleek, dark-themed, and modern Google Chrome extension that allows users to instantly generate and download QR codes from any text or URL. Built with security and speed in mind, it utilizes client-side generation without sending your data to external APIs.

## Features

* **Instant Generation:** Create QR codes in real-time as you input text or links.
* **Modern UI:** Features a glassmorphic, dark-mode design with neon gradient accents.
* **Local Processing:** Your data never leaves your browser. QR codes are generated locally using JavaScript.
* **One-Click Download:** Save your generated QR codes directly to your device as PNG files.
* **Auto-Focus:** The input area is automatically focused when opened for rapid workflows.

## Installation

Since this extension is in development and may not yet be on the Chrome Web Store, you can install it locally as an unpacked extension:

1. Download or clone this repository to your local machine.
2. Open Google Chrome and navigate to `chrome://extensions/`.
3. In the top right corner, enable the **Developer mode** toggle.
4. In the top left corner, click the **Load unpacked** button.
5. Select the folder containing the extension files (the folder with the `manifest.json` file).
6. The extension will now appear in your browser's extension bar.

## User Guide

Using the extension is straightforward. Follow these steps to generate and save your QR codes:

### Generating a QR Code
1. Click on the extension icon in your Chrome toolbar to open the popup.
2. The cursor will automatically focus on the text area. Type or paste your desired text, URL, or data.
3. Click the **Generate** button. 
4. Your generated QR code will instantly appear in the display box at the bottom.

### Downloading a QR Code
1. Once a QR code has been successfully generated, the **Download** button will become active.
2. Click the **Download** button.
3. The QR code will be saved to your computer's default downloads folder as `qr-code.png`.

## File Structure

* `manifest.json` - Defines the extension's metadata, permissions, and popup files.
* `popup.html` - The structure and layout of the user interface.
* `style.css` - Custom styling utilizing a dark space theme and smooth hover transitions.
* `popup.js` - Handles input processing, canvas rendering, and download triggers.
* `qrcode.min.js` - The core script library utilized to render the QR graphics.

## License

This project is licensed under the MIT License - see the LICENSE file for details.
