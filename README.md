# samir539.github.io

This is a static HTML and CSS site with JavaScript for LaTeX posts. There is no build step or dependency install.

LaTeX posts load LaTeX.js and its fonts from jsDelivr, so rendering requires an internet connection. If rendering fails, the source text is displayed.

## Preview locally

From the project folder, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8000> in your browser. Leave the terminal running while you work; refresh the page after saving a change. Stop the server with `Ctrl+C`.
