---
title: Give the entry a title
date: 2026-11-26
summary: One sentence that shows under the title on the home page.
short: A shorter title for the side menu (optional)
label: in progress
image: images/my-figure.png
---

Write the entry here in plain text. Leave a blank line between paragraphs.

## A sub-heading

- Bullet points start with a dash.
- **Bold** and *italic* work, and so do [links](https://example.org).

Put pictures in the `posts/images` folder and show them like this:

![What the picture shows](images/my-figure.png)

*Figure 1. A line in italics right under a picture becomes its caption.*

The `label` line is a small tag such as "negative result", "in progress" or
"side quest". The `image` line is the picture shown when the entry is shared.
Both can be left out.

To post a Claude artifact instead of written text, save the artifact as an
HTML file and put it in this folder with a dated name, for example
`2026-12-01-codon-usage-explorer.html`. Its page title becomes the headline.

An artifact can carry the same details as a written entry. Put them in a
comment at the very top of the HTML file:

    <!--
    title: The full headline
    short: A shorter title for the menu
    label: study
    summary: One sentence for the home page and for shared links.
    image: images/my-figure.png
    layout: page
    -->

`layout: page` publishes the artifact as a full page of its own, exactly as it
looks in Claude, with the site's header above it. Without that line the
artifact is shown in a frame next to the b.logs menu.

Files whose name starts with an underscore, like this one, are never published.
