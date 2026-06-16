# The Dev Journal — React Blog UI

A React blog with search, filter, and sort functionality built with Vite.

## Project Structure

```
src/
  components/
    Header.jsx       # Site header with brand and tagline
    Header.css
    SearchBar.jsx    # Live search input with clear button
    SearchBar.css
    FilterBar.jsx    # Tag filter pills + sort dropdown
    FilterBar.css
    PostCard.jsx     # Blog post card with like button
    PostCard.css
    Modal.jsx        # Full post reader modal
    Modal.css
  data/
    posts.json       # Blog post data (9 posts)
  App.jsx            # Root component — state & filtering logic
  App.css            # Global layout styles
  main.jsx           # React entry point
index.html
vite.config.js
package.json
```

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

## Features

- **Search** — live search across title, excerpt, tag, and author
- **Filter** — tag filter pills (All, React, Backend, Database, CSS, JavaScript, DevOps)
- **Sort** — Newest first / Oldest first / Most liked
- **Like** — toggle like on any post, count updates live
- **Modal** — click any card to read the full article
- **Featured** — first post auto-promotes to full-width card on default view

## Add More Posts

Edit `src/data/posts.json` and add a new object following the existing schema:

```json
{
  "id": 10,
  "title": "Your Post Title",
  "excerpt": "Short description shown on the card.",
  "tag": "React",
  "color": "#E6F1FB",
  "textColor": "#0C447C",
  "author": "Your Name",
  "initials": "YN",
  "avatarBg": "#B5D4F4",
  "avatarText": "#0C447C",
  "date": "Jun 1, 2025",
  "readTime": "5 min",
  "likes": 0,
  "featured": false,
  "body": "Full article body here.\n\nSeparate paragraphs with a blank line."
}
```
