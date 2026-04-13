# Contributing to the Webring

Want to add your 90s-style homepage to the ring? Here's how.

## Rules

1. **One single `.html` file** — your entire site lives in one file
2. **Inline or separate CSS** — if separate, name it `yourpage.css`
3. **No external JS dependencies** — no React, no jQuery, no npm. Vanilla JS only
4. **No build step** — it should work by opening the file in a browser
5. **Keep it PG-13** — weird is great, offensive is not
6. **Make it feel like the 90s** — Geocities, Angelfire, Tripod energy. Comic Sans encouraged
7. **Include the webring nav** — so people can keep clicking through (see template below)

## How to Add Your Site

1. Fork this repo
2. Create your `.html` file in the root directory (e.g. `mypage.html`)
3. Add the webring navigation somewhere on your page (see template)
4. Add your file to the `RING` array in `ring.js`
5. Open a PR with a short description of your site's vibe

## Webring Nav

Paste this at the bottom of your page, inside `<body>`:

```html
<h3 style="text-align:center">~ webring ~</h3>
<p style="text-align:center">
  <a id="prev" href="#">« prev</a> |
  <a id="rand" href="#">random</a> |
  <a id="next" href="#">next »</a>
  <br><a href="index.html">home</a>
</p>
<script src="ring.js"></script>
```

That's it. The `ring.js` script handles all the navigation automatically.

## Starter Template

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Your Page Title</title>
  <style>
    /* go wild */
    body { background: #000; color: #0f0; font-family: monospace; }
  </style>
</head>
<body>

  <!-- your beautiful 90s content here -->

  <!-- webring nav (required) -->
  <h3 style="text-align:center">~ webring ~</h3>
  <p style="text-align:center">
    <a id="prev" href="#">« prev</a> |
    <a id="rand" href="#">random</a> |
    <a id="next" href="#">next »</a>
    <br><a href="index.html">home</a>
  </p>
  <script src="ring.js"></script>
</body>
</html>
```

## Tips

- Marquees, blink tags, visitor counters, guestbooks, "under construction" gifs — all encouraged
- The more different your site looks from the others, the better
- Browse the existing sites for inspiration (or what NOT to do)
- Test locally by opening `index.html` and clicking through the ring
