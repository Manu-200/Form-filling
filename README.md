AI-assisted Form Filling — Static Demo
=====================================

What this is
------------
A lightweight client-side demo that shows how to auto-fill an HTML form from JSON data and export the filled form to PDF using html2canvas + jsPDF.

Files in this package
---------------------
- index.html       — Single-page demo (open in a browser).
- app.js           — JavaScript that handles auto-fill and PDF export.
- sample_data.json — Example JSON payload showing expected fields.
- README.md        — This file.

How to use
----------
1. Unzip the package.
2. Open index.html in a modern browser (Chrome/Edge/Firefox).
3. Click "Load sample JSON", then "Auto-fill form".
4. Edit values if you want, then click "Export to PDF" to download the filled form as a PDF.

Integrating real AI
-------------------
To add AI (for example: image OCR, entity extraction, or natural-language parsing):
- Build a small backend endpoint that accepts an image or free-text input.
- The backend calls an AI model (OpenAI or other) to extract fields and returns structured JSON.
- The browser fetches that JSON and passes it to `autoFillFromJSON(...)`.

License
-------
MIT — this demo code is free to use.

