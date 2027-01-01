# Blog posts

Each file here is one post, at `/blog/<file name>`. Passage writes them, and they can also be edited by hand.
A push to `main` puts them on the site.

    ---
    title: "the title"
    description: "a line for the blog page and link previews"
    date: "2026-12-27"
    draft: true
    ---

    The text, in Markdown.

`draft: true` shows the “draft” label. It does not hide the post.

| Typed | Shown |
| --- | --- |
| `*italic*`, `**bold**` | *italic*, **bold** |
| `# Section`, `### Smaller section` | headings |
| `[words](https://example.com)` | a link |
| `![what it shows](/blog/name.png)` on its own line | an image, kept in `public/blog` |
| `> quote`, with a last line `> — name` | a quote and who said it |
| `- item` or `1. item` | a list |
| `text[^1]`, and `[^1]: the note` on its own line | a margin note |
| `10^172^` | superscript |

A new line in the text is a new line on the page. An empty line starts a new paragraph.
Straight quotes become curly. HTML is not used; it shows as typed.
