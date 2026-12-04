function showSource(post, error) {
    // Keep the post readable when the CDN or LaTeX parser fails.
    const source = document.createElement("pre");
    source.style.whiteSpace = "pre-wrap";
    source.textContent = post.textContent.trim();
    const message = document.createElement("p");
    message.textContent = "LaTeX could not be rendered. Source text is shown below.";
    post.replaceWith(message, source);
    console.error("LaTeX rendering failed:", error);
}

try {
    const { LaTeXJSComponent } = await import("https://cdn.jsdelivr.net/npm/latex.js@0.12.4/dist/latex.mjs");

    class SiteLaTeXComponent extends LaTeXJSComponent {
        async onContentReady() {
            try {
                await super.onContentReady();
            } catch (error) {
                showSource(this, error);
                return;
            }

            // LaTeX.js applies the document's default paper margins to these
            // variables. Widen the text block to suit the site's post column.
            this.style.setProperty("--textwidth", "92%");
            this.style.setProperty("--marginleftwidth", "4%");
            this.style.setProperty("--marginrightwidth", "4%");
            this.style.fontSize = "1.04em";
            this.style.visibility = "visible";

            const headings = [...this.shadow.querySelectorAll("h1, h2, h3, h4, h5, h6")];
            if (!headings.length || !this.parentElement) return;

            const contents = document.createElement("details");
            contents.className = "latex-contents";

            const summary = document.createElement("summary");
            summary.textContent = "Contents";
            contents.append(summary);

            const list = document.createElement("ol");
            for (const heading of headings) {
                const item = document.createElement("li");
                item.style.marginLeft = `${Math.max(0, Number(heading.tagName.slice(1)) - 2) * 0.8}rem`;

                const link = document.createElement("a");
                link.href = "#";
                link.textContent = heading.textContent.trim();
                link.addEventListener("click", (event) => {
                    event.preventDefault();
                    heading.scrollIntoView({ behavior: "smooth", block: "start" });
                });

                item.append(link);
                list.append(item);
            }

            contents.append(list);
            this.parentElement.insertBefore(contents, this);
        }
    }

    customElements.define("latex-js", SiteLaTeXComponent);
} catch (error) {
    document.querySelectorAll("latex-js").forEach(post => showSource(post, error));
}
