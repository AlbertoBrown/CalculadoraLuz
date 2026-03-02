# Copilot Instructions for Tarifa de luz calculador

## Project Overview
This is a client-side web application for comparing electricity tariffs and simulating savings. The workspace consists of multiple HTML, CSS, and JS files, each representing a distinct tool or view:
- **simulador**: Simulates electricity costs under different tariffs
- **comparador**: Compares multiple tariffs side-by-side
- **ahorros**: Calculates and displays potential savings
- **resumen-ahorro**: Summarizes savings across scenarios
- **index.html**: Main entry point, links to all tools

## Architecture & Data Flow
- Each tool (simulador, comparador, ahorros, resumen-ahorro) is implemented as a separate HTML/CSS/JS triplet.
- Data is processed entirely on the client; there is no backend or API integration.
- Cross-component communication is handled via DOM manipulation and local storage (if present).
- Shared styles are in `styles.css`; tool-specific styles are in their respective CSS files.
- Images are stored in the `img/` directory and referenced by the HTML files.

## Developer Workflows
- **No build step**: All files are static and can be opened directly in a browser.
- **Debugging**: Use browser DevTools to inspect DOM, JS errors, and network requests.
- **Testing**: Manual testing by interacting with the UI; no automated test suite is present.
- **Adding features**: Extend the relevant JS/HTML/CSS files for the tool you wish to modify.

## Project-Specific Conventions
- Each tool's JS file is named after the tool (e.g., `simulador.js` for `simulador.html`).
- Functions are generally defined in the global scope; avoid polluting the global namespace when possible.
- UI updates are performed via direct DOM manipulation.
- Use clear, descriptive IDs and classes in HTML for targeting elements in JS and CSS.
- Keep business logic in JS files; avoid embedding scripts in HTML except for initialization.

## Integration Points
- No external dependencies or frameworks are used; all code is vanilla JS/CSS/HTML.
- If adding third-party libraries, include them via CDN in the relevant HTML file and document the change here.

## Key Files
- `index.html`: Main navigation and entry point
- `simulador.html`, `simulador.js`, `simulador.css`: Tariff simulation tool
- `comparador.html`, `comparador.js`, `comparador.css`: Tariff comparison tool
- `ahorros.html`, `ahorros.js`, `ahorros.css`: Savings calculator
- `resumen-ahorro.html`, `resumen-ahorro.js`, `resumen-ahorro.css`: Savings summary
- `styles.css`: Shared styles
- `img/`: Static images

## Example Pattern
To add a new tool:
1. Create `toolname.html`, `toolname.js`, and `toolname.css`.
2. Link the JS and CSS in the HTML file.
3. Add navigation to `index.html`.
4. Follow naming and structure conventions as above.

---
For questions or unclear conventions, review existing files for examples or ask for clarification.